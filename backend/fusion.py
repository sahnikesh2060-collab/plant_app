"""Combine the offline model's result and Gemini's opinion into ONE answer for the farmer.

How the two are mixed:
  * Gemini names one of the 38 classes the offline model knows:
      its vote (weighted by how confident it says it is) is added to the offline scores and the
      class with the highest total wins. Agreement therefore raises certainty; disagreement lowers
      it and the loser is listed under "it could also be".
  * Gemini names something outside those 38 classes:
      - a crop the offline model was never trained on, and the farmer did not pick a crop:
        the offline scores mean nothing there, so Gemini's answer is used (never "very sure");
      - otherwise the offline answer is kept unless it was itself unsure.
  * Gemini sees no plant: the answer becomes "not sure".

The weights reflect a live check on dataset photos, where the offline model was right more often
than Gemini; Gemini alone can never push the answer to "very sure".
"""

from treatments import CROPS, LANGUAGES, get_info, is_healthy

HIGH_CONFIDENCE = 85.0
LOW_CONFIDENCE = 60.0
# How much Gemini's vote counts, on the same 0-1 scale as the offline model's score for a class.
VOTE = {"high": 0.6, "medium": 0.4, "low": 0.2}
# A vote from a lighter "flash-lite" model counts for less: with this factor a confident lite
# disagreement can no longer pull a very sure offline answer (99%) below "very sure".
LITE_MODEL_FACTOR = 0.25
# Confidence shown when the answer comes from Gemini alone.
ONLINE_ONLY_CONFIDENCE = {"high": 75.0, "medium": 55.0}


def _certainty(confidence):
    if confidence >= HIGH_CONFIDENCE:
        return "high"
    return "medium" if confidence >= LOW_CONFIDENCE else "low"


def _alternative(class_name, share):
    info = get_info(class_name)["info"]
    return {
        "raw_class": class_name,
        "confidence": round(share, 1),
        "title": {language: info[language]["title"] for language in LANGUAGES},
    }


def _alternative_text(title, share):
    return {"raw_class": "online", "confidence": round(share, 1), "title": {language: title for language in LANGUAGES}}


def _from_class(local, class_name, confidence, alternatives):
    """Answer for one of the 38 known classes, with advice from the app's own knowledge base."""
    details = get_info(class_name)
    english = details["info"]["en"]
    result = dict(local)
    result.update(
        {
            "raw_class": class_name,
            "crop": details["crop_id"],
            "is_healthy": is_healthy(class_name),
            "category": "Healthy" if is_healthy(class_name) else "Disease",
            "disease": english["title"],
            "confidence": round(confidence, 2),
            "certainty": _certainty(confidence),
            "severity": details["severity"],
            "type": details["type"],
            "curable": details["curable"],
            "info": details["info"],
            "treatment": " ".join(english["steps"]),
            "prevention": " ".join(english["prevention"]),
            "alternatives": alternatives,
        }
    )
    return result


def _online_title(opinion):
    return " – ".join(part for part in (opinion["crop"], opinion["problem"]) if part)


def _from_opinion(local, opinion):
    """Answer taken from Gemini (a crop or problem the offline model does not know)."""
    title = _online_title(opinion)
    block = {
        "crop": opinion["crop"],
        "name": opinion["problem"],
        "title": title,
        "symptoms": opinion["evidence"],
        "steps": list(opinion["steps"]),
        "prevention": list(opinion["prevention"]),
    }
    healthy = opinion["is_healthy"]
    severity = "none" if healthy else (opinion["severity"] if opinion["severity"] != "none" else "low")
    confidence = ONLINE_ONLY_CONFIDENCE[opinion["confidence"]]
    result = dict(local)
    result.update(
        {
            "raw_class": "online",
            "curable": "unknown",
            "related": [],
            "crop": opinion["known_crop"] if opinion["known_crop"] in CROPS else None,
            "is_healthy": healthy,
            "category": "Healthy" if healthy else "Disease",
            "disease": title,
            "confidence": confidence,
            "certainty": _certainty(confidence),
            "severity": severity,
            "type": opinion["problem_type"] if opinion["problem_type"] in ("fungus", "bacteria", "virus", "pest") else "unknown",
            # The text exists only in the language that was asked for; show it whatever language is picked later.
            "info": {language: block for language in LANGUAGES},
            "treatment": " ".join(block["steps"]),
            "prevention": " ".join(block["prevention"]),
            "alternatives": [_alternative(local["raw_class"], 100.0 - confidence)],
        }
    )
    return result


def fuse(local, scores, class_names, opinion, selected_crop=None):
    """One combined answer.

    local:         the offline result (as returned to the web app)
    scores:        the offline score of every class, in class_names order (after the crop filter)
    opinion:       Gemini's cleaned reply (gemini_client.clean_opinion)
    selected_crop: the crop the farmer picked, or None for "not sure"
    """
    warnings = list(local.get("warnings", []))

    if not opinion["is_plant"]:
        result = dict(local)
        if "no_leaf" not in warnings:
            warnings.append("no_leaf")
        result.update({"warnings": warnings, "certainty": "low", "combined": "conflict"})
        return result

    # Gemini clearly sees a leaf: the simple colour check that said "no leaf" was a false alarm.
    if opinion["confidence"] != "low":
        warnings = [code for code in warnings if code != "no_leaf"]

    local_class = local["raw_class"]
    online_class = opinion["known_class"]
    confident = opinion["confidence"] in ("high", "medium")

    if online_class != "none":
        totals = {name: float(score) for name, score in zip(class_names, scores)}
        vote = VOTE[opinion["confidence"]]
        if "lite" in str(opinion.get("model", "")):
            vote *= LITE_MODEL_FACTOR  # the lighter Gemini models were wrong more often in live checks
        totals[online_class] = totals.get(online_class, 0.0) + vote
        order = sorted(totals, key=totals.get, reverse=True)
        winner, runner_up = order[0], order[1]
        share = 100.0 * totals[winner] / (totals[winner] + totals[runner_up])
        alternatives = [_alternative(runner_up, 100.0 - share)] if 100.0 - share >= 3.0 else []
        result = _from_class(local, winner, share, alternatives)
        result["combined"] = "agree" if online_class == local_class else "conflict"

    else:
        unknown_crop = opinion["known_crop"] == "other"
        has_advice = len(opinion["steps"]) >= 2
        if unknown_crop:
            use_online = confident and has_advice and not selected_crop
        else:
            use_online = confident and has_advice and local["certainty"] != "high"

        if use_online:
            result = _from_opinion(local, opinion)
            result["combined"] = "online"
        else:
            result = dict(local)
            result["combined"] = "offline"
            if confident:
                # A confident objection the app cannot adopt still lowers how sure it is.
                confidence = min(float(local["confidence"]), 80.0)
                result["confidence"] = round(confidence, 2)
                result["certainty"] = _certainty(confidence)
                result["alternatives"] = [_alternative_text(_online_title(opinion), 100.0 - confidence)]
                result["combined"] = "conflict"

    result["warnings"] = warnings
    if "no_leaf" in warnings or "crop_mismatch" in warnings:
        result["certainty"] = "low"
    return result
