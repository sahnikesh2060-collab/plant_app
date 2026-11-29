"""Optional online second opinion from Google Gemini.

The offline model always produces the main result. When a GEMINI_API_KEY is configured, the app can
also send the photo to Gemini and show what it thinks. Nothing here runs without a key.

Settings (environment variables, usually from backend/.env):
    GEMINI_API_KEY   the key from https://aistudio.google.com/apikey
    GEMINI_MODEL     optional; default = newest "gemini-<version>-flash" the key can use
    GEMINI_TIMEOUT   optional; seconds to wait for one model to answer (default 25)
"""

import base64
import io
import json
import os
import re
import time
import urllib.error
import urllib.request

from treatments import CROPS, crop_id_of

DEFAULT_API_ROOT = "https://generativelanguage.googleapis.com/v1beta"
FALLBACK_MODEL = "gemini-flash-latest"
BUSY_REST_SECONDS = 300  # how long an overloaded model is skipped
MAX_TOTAL_SECONDS = 50  # stop trying further models after this long

LANGUAGE_NAMES = {
    "en": "English",
    "hi": "Hindi, written in Devanagari script",
    "ne": "Nepali, written in Devanagari script",
}
PROBLEM_TYPES = ["fungus", "bacteria", "virus", "pest", "nutrient", "water_stress", "other", "healthy", "unknown"]
CONFIDENCE_LEVELS = ["high", "medium", "low"]
SEVERITY_LEVELS = ["none", "low", "medium", "high"]
KNOWN_CROPS = list(CROPS)  # the crops the offline model was trained on


class GeminiError(RuntimeError):
    """Raised with a short machine-readable code: no_internet, bad_key, quota, bad_model, blocked, bad_reply, service."""

    def __init__(self, code, message):
        super().__init__(message)
        self.code = code


class GeminiAdvisor:
    def __init__(self):
        self.api_key = os.environ.get("GEMINI_API_KEY", "").strip()
        self.api_root = os.environ.get("GEMINI_API_ROOT", DEFAULT_API_ROOT).rstrip("/")
        self.pinned_model = os.environ.get("GEMINI_MODEL", "").strip() or None
        self.model = self.pinned_model  # the model that answered most recently (shown in /api/health)
        self.timeout = float(os.environ.get("GEMINI_TIMEOUT", "25"))
        self._candidates = []
        self._candidates_at = 0.0
        self._skip_until = {}  # model -> time until which it is not tried (it was busy or missing)
        self._rejected_options = {}  # model -> optional request settings it does not accept

    @property
    def enabled(self):
        return bool(self.api_key)

    # ------------------------------------------------------------------ HTTP

    def _call(self, method, path, payload=None):
        request = urllib.request.Request(
            f"{self.api_root}/{path}",
            data=json.dumps(payload).encode("utf-8") if payload is not None else None,
            method=method,
            headers={"x-goog-api-key": self.api_key, "Content-Type": "application/json"},
        )
        try:
            with urllib.request.urlopen(request, timeout=self.timeout) as response:
                return json.loads(response.read().decode("utf-8"))
        except urllib.error.HTTPError as error:
            body = error.read().decode("utf-8", "replace")
            try:
                message = json.loads(body)["error"]["message"]
            except Exception:  # noqa: BLE001 - any unparseable error body
                message = body[:200]
            lowered = (message + body).lower()
            if error.code in (401, 403) or "api key not valid" in lowered or "api_key_invalid" in lowered:
                raise GeminiError("bad_key", "The Gemini API key was rejected.") from None
            if error.code == 429:
                # The free tier allows only a few requests per day per model; Google says when to retry.
                limit_error = GeminiError("quota", "The Gemini usage limit was reached.")
                delay = re.search(r'"retryDelay"\s*:\s*"(\d+(?:\.\d+)?)s"', body)
                limit_error.retry_after = float(delay.group(1)) if delay else 60.0
                raise limit_error from None
            if error.code == 404:
                raise GeminiError("bad_model", f"Gemini model not found: {message[:160]}") from None
            if error.code == 400:
                raise GeminiError("bad_request", message[:300]) from None
            if error.code in (500, 503):
                raise GeminiError("busy", f"Gemini is busy (HTTP {error.code}): {message[:160]}") from None
            raise GeminiError("service", f"Gemini returned HTTP {error.code}: {message[:160]}") from None
        except TimeoutError:
            # Connected, but no answer in time: the model is overloaded, not the internet.
            raise GeminiError("busy", "Gemini took too long to answer.") from None
        except (urllib.error.URLError, OSError) as error:
            raise GeminiError("no_internet", f"Could not reach Gemini: {error}") from None
        except ValueError:
            raise GeminiError("bad_reply", "Gemini sent an unreadable reply.") from None

    def _candidate_models(self):
        """Models to try, best first: newest Flash, then older Flash, then Flash-Lite (list kept for an hour)."""
        if self._candidates and time.time() - self._candidates_at < 3600:
            return self._candidates
        flash, lite = [], []
        try:
            listing = self._call("GET", "models?pageSize=200")
            for item in listing.get("models", []):
                if "generateContent" not in item.get("supportedGenerationMethods", []):
                    continue
                match = re.fullmatch(r"models/gemini-(\d+(?:\.\d+)?)-flash(-lite)?", item.get("name", ""))
                if match:
                    (lite if match.group(2) else flash).append((float(match.group(1)), item["name"].split("/", 1)[1]))
        except GeminiError as error:
            if error.code in ("bad_key", "no_internet", "quota"):
                raise
        names = [name for _, name in sorted(flash, reverse=True)] + [name for _, name in sorted(lite, reverse=True)]
        if self.pinned_model:
            names = [self.pinned_model] + [name for name in names if name != self.pinned_model]
        self._candidates = names or [FALLBACK_MODEL]
        self._candidates_at = time.time()
        return self._candidates

    # ------------------------------------------------------------ the question

    def second_opinion(self, image, lang, class_names, crop=None, local_label=None, local_confidence=None):
        """Ask Gemini what it sees. Returns a cleaned dict; raises GeminiError on any failure."""
        if not self.enabled:
            raise GeminiError("disabled", "No Gemini API key is configured.")
        lang = lang if lang in LANGUAGE_NAMES else "en"
        candidates = self._candidate_models()

        small = image.copy()
        small.thumbnail((1024, 1024))
        buffer = io.BytesIO()
        small.convert("RGB").save(buffer, "JPEG", quality=85)

        parts = [
            {"inlineData": {"mimeType": "image/jpeg", "data": base64.b64encode(buffer.getvalue()).decode("ascii")}},
            {"text": build_prompt(lang, class_names, crop, local_label, local_confidence)},
        ]
        contents = [{"role": "user", "parts": parts}]
        schema = reply_schema(class_names)

        # Google's newest model is sometimes overloaded. Models that just failed are skipped for a
        # while, so later photos go straight to one that works; if every model is resting, try anyway.
        now = time.time()
        usable = [model for model in candidates if self._skip_until.get(model, 0) <= now] or candidates
        deadline = now + MAX_TOTAL_SECONDS
        last_error = None
        quota_error = None
        busy_error = None
        for model in usable[:7]:
            if last_error is not None and time.time() > deadline:
                break
            try:
                opinion = clean_opinion(extract_json(self._generate(model, contents, schema)), class_names)
            except GeminiError as error:
                if error.code == "busy":
                    self._skip_until[model] = time.time() + BUSY_REST_SECONDS
                    busy_error = error
                elif error.code == "quota":
                    # Google counts usage per model, so another model may still have room. Leave this
                    # one alone until Google says it is available again (up to a day on the free tier).
                    wait = min(max(getattr(error, "retry_after", 60.0), 30.0), 24 * 3600.0)
                    self._skip_until[model] = time.time() + wait
                    quota_error = error
                elif error.code == "bad_model":
                    self._skip_until[model] = time.time() + 24 * 3600
                elif error.code not in ("blocked", "bad_reply"):
                    raise
                last_error = error
                continue
            opinion["lang"] = lang
            opinion["model"] = model
            self.model = model
            return opinion
        # Report the most useful reason: the usage limit first, then "busy", then anything else.
        raise quota_error or busy_error or last_error

    def _generate(self, model, contents, schema):
        """One generateContent call. Optional settings a model rejects are dropped and remembered."""
        rejected = self._rejected_options.setdefault(model, set())
        while True:
            config = {"responseMimeType": "application/json", "temperature": 0.2}
            if "thinking" not in rejected:
                # Without this the model "thinks" for 10+ seconds; a photo diagnosis does not need it.
                config["thinkingConfig"] = {"thinkingLevel": "low"}
            if "schema" not in rejected:
                config["responseJsonSchema"] = schema
            try:
                return self._call(
                    "POST", f"models/{model}:generateContent", {"contents": contents, "generationConfig": config}
                )
            except GeminiError as error:
                if error.code != "bad_request":
                    raise
                # API versions differ in which optional fields they accept; the prompt alone is enough.
                if "thinking" not in rejected:
                    rejected.add("thinking")
                elif "schema" not in rejected:
                    rejected.add("schema")
                else:
                    raise


def build_prompt(lang, class_names, crop, local_label, local_confidence):
    lines = [
        "You are a careful plant pathologist helping a smallholder farmer.",
        "Look at the attached photo of a plant leaf and answer with one JSON object only.",
        "",
        f"The farmer says the crop is: {crop or 'not given'}.",
    ]
    if local_label:
        shown = f" ({local_confidence:.0f}% confidence)" if isinstance(local_confidence, (int, float)) else ""
        lines.append(
            f"An offline computer model guessed: {local_label}{shown}. "
            "Judge the photo yourself - do not simply repeat that guess."
        )
    lines += [
        "",
        "Rules:",
        "- If the photo does not show a plant, set is_plant to false and leave the text fields empty.",
        "- Name the crop you actually see, even if it differs from what the farmer said.",
        "- If the photo is not enough to tell the problem, say so and set confidence to \"low\". Never invent a diagnosis.",
        "- problem: the disease, pest or disorder. For a healthy leaf set is_healthy to true and problem to the word for healthy.",
        "- evidence: one or two sentences on what you see in the photo that supports your answer.",
        "- steps: exactly 3 practical things the farmer should do now, each one or two short sentences.",
        "- prevention: 2 or 3 short tips to prevent it next season.",
        "- Chemicals: name active ingredients only in general terms (for example mancozeb or a copper fungicide), "
        "never give doses - say to follow the product label. Say when an agriculture expert is needed.",
        "- known_class: the one label from the list below that means exactly the same crop AND the same problem "
        "as your answer; otherwise \"none\".",
        f"- known_crop: which of these crops the leaf is from: {', '.join(KNOWN_CROPS)}; or \"other\" for any other plant.",
        "- severity: how urgent this is for the farmer: none (healthy), low, medium or high.",
        f"- Write crop, problem, evidence, steps and prevention in {LANGUAGE_NAMES[lang]}, in simple words.",
        "",
        "known_class labels: " + ", ".join(class_names),
        "",
        "JSON fields: is_plant (boolean), crop (string), is_healthy (boolean), problem (string), "
        f"problem_type (one of {', '.join(PROBLEM_TYPES)}), confidence (one of high, medium, low), "
        "evidence (string), steps (array of strings), prevention (array of strings), known_class (string), "
        "known_crop (string), severity (one of none, low, medium, high).",
    ]
    return "\n".join(lines)


def reply_schema(class_names):
    text = {"type": "string"}
    return {
        "type": "object",
        "properties": {
            "is_plant": {"type": "boolean"},
            "crop": text,
            "is_healthy": {"type": "boolean"},
            "problem": text,
            "problem_type": {"type": "string", "enum": PROBLEM_TYPES},
            "confidence": {"type": "string", "enum": CONFIDENCE_LEVELS},
            "evidence": text,
            "steps": {"type": "array", "items": text},
            "prevention": {"type": "array", "items": text},
            "known_class": {"type": "string", "enum": list(class_names) + ["none"]},
            "known_crop": {"type": "string", "enum": KNOWN_CROPS + ["other"]},
            "severity": {"type": "string", "enum": SEVERITY_LEVELS},
        },
        "required": [
            "is_plant", "crop", "is_healthy", "problem", "problem_type", "confidence", "evidence", "steps",
            "prevention", "known_class", "known_crop", "severity",
        ],
    }


def extract_json(reply):
    candidates = reply.get("candidates") or []
    if not candidates:
        reason = (reply.get("promptFeedback") or {}).get("blockReason", "no answer")
        raise GeminiError("blocked", f"Gemini gave no answer ({reason}).")
    parts = (candidates[0].get("content") or {}).get("parts") or []
    text = "".join(part.get("text", "") for part in parts if not part.get("thought")).strip()
    text = re.sub(r"^```(?:json)?\s*|\s*```$", "", text)
    start, end = text.find("{"), text.rfind("}")
    if start < 0 or end <= start:
        raise GeminiError("bad_reply", "Gemini did not return JSON.")
    try:
        data = json.loads(text[start : end + 1])
    except ValueError:
        raise GeminiError("bad_reply", "Gemini returned invalid JSON.") from None
    if not isinstance(data, dict):
        raise GeminiError("bad_reply", "Gemini returned an unexpected JSON shape.")
    return data


def _clean_text(value, limit=600):
    return str(value).strip()[:limit] if isinstance(value, (str, int, float)) and not isinstance(value, bool) else ""


def _clean_list(value, limit=5):
    if not isinstance(value, list):
        return []
    return [text for text in (_clean_text(item, 400) for item in value) if text][:limit]


def clean_opinion(data, class_names):
    """Never trust the reply's shape: coerce every field to what the web app expects."""
    known = _clean_text(data.get("known_class"), 120)
    problem_type = _clean_text(data.get("problem_type"), 30).lower()
    confidence = _clean_text(data.get("confidence"), 10).lower()
    known_crop = _clean_text(data.get("known_crop"), 30).lower()
    severity = _clean_text(data.get("severity"), 10).lower()
    is_plant = data.get("is_plant") is not False
    opinion = {
        "is_plant": is_plant,
        "crop": _clean_text(data.get("crop"), 80),
        "is_healthy": data.get("is_healthy") is True,
        "problem": _clean_text(data.get("problem"), 160),
        "problem_type": problem_type if problem_type in PROBLEM_TYPES else "unknown",
        "confidence": confidence if confidence in CONFIDENCE_LEVELS else "low",
        "evidence": _clean_text(data.get("evidence")),
        "steps": _clean_list(data.get("steps")),
        "prevention": _clean_list(data.get("prevention")),
        "known_class": known if known in class_names else "none",
        "known_crop": known_crop if known_crop in KNOWN_CROPS else "other",
        "severity": severity if severity in SEVERITY_LEVELS else "medium",
    }
    if opinion["known_class"] != "none":
        # A known class fixes the crop; do not let a contradictory crop field through.
        opinion["known_crop"] = crop_id_of(opinion["known_class"]) or opinion["known_crop"]
    if is_plant and not (opinion["crop"] or opinion["problem"]):
        raise GeminiError("bad_reply", "Gemini's answer was empty.")
    return opinion
