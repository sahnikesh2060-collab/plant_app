import json
import pickle
from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter, ImageOps, UnidentifiedImageError

from treatments import CROPS, crop_id_of, get_info, is_healthy

MODEL_DIR = Path(__file__).resolve().parent / "models"

# Confidence (in %) needed before the app presents a result as reliable.
HIGH_CONFIDENCE = 85.0
LOW_CONFIDENCE = 60.0

# Photo quality limits (see quality_warnings).
MIN_BRIGHTNESS = 45.0
MAX_BRIGHTNESS = 235.0
MIN_SHARPNESS = 8.0
MIN_PLANT_FRACTION = 0.03


class ModelNotReady(RuntimeError):
    """Raised when no trained model could be loaded."""


class PredictionService:
    def __init__(self, model_path=None):
        self.model_path = Path(model_path) if model_path else self._default_model_path()
        self.class_names = []
        self.model_error = None
        self.model_kind = None
        self.model_name = None
        self.validation_accuracy = None
        self.temperature = 1.0
        self.image_size = 224
        self.mean = np.asarray([0.485, 0.456, 0.406], dtype=np.float32)
        self.std = np.asarray([0.229, 0.224, 0.225], dtype=np.float32)
        self.model = self._load_model()

    @property
    def model_loaded(self):
        return self.model is not None

    # ------------------------------------------------------------------ loading

    def _default_model_path(self):
        onnx_model = MODEL_DIR / "plant_disease_cnn.onnx"
        if onnx_model.exists():
            return onnx_model
        return MODEL_DIR / "plant_disease_model.pkl"

    def _load_model(self):
        if not self.model_path.exists():
            self.model_error = f"No trained model found at {self.model_path}. Run backend/train_cnn.py first."
            return None
        try:
            if self.model_path.suffix.lower() == ".onnx":
                return self._load_onnx_model()
            if self.model_path.suffix.lower() == ".pkl":
                return self._load_pickle_model()
            self.model_error = f"Unsupported model file type: {self.model_path.name}"
        except Exception as exc:  # noqa: BLE001 - report any load problem through /health
            self.model_error = f"Could not load model at {self.model_path}: {exc}"
        return None

    def _load_onnx_model(self):
        import onnxruntime as ort

        metadata = json.loads(self.model_path.with_suffix(".json").read_text(encoding="utf-8"))
        self.class_names = metadata["class_names"]
        self.validation_accuracy = metadata.get("validation_accuracy")
        self.temperature = float(metadata.get("temperature", 1.0))
        self.image_size = int(metadata.get("image_size", 224))
        self.mean = np.asarray(metadata.get("mean", self.mean), dtype=np.float32)
        self.std = np.asarray(metadata.get("std", self.std), dtype=np.float32)
        self.model_name = metadata.get("arch", "cnn")
        self.model_kind = "onnx"
        return ort.InferenceSession(str(self.model_path), providers=["CPUExecutionProvider"])

    def _load_pickle_model(self):
        # Original scikit-learn model shipped with the project (lower accuracy fallback).
        with self.model_path.open("rb") as file:
            payload = pickle.load(file)
        self.class_names = payload["class_names"]
        self.validation_accuracy = payload.get("validation_accuracy")
        self.model_name = "sklearn_sgd"
        self.model_kind = "sklearn"
        return payload["model"]

    # --------------------------------------------------------------- prediction

    def predict(self, image_file, crop=None):
        return self.analyse(self._read_image(image_file), crop)[0]

    def analyse(self, image, crop=None):
        """Offline result for an opened image, plus the score of every class (after the crop filter)."""
        if not self.model_loaded:
            raise ModelNotReady(self.model_error or "The disease model is not installed.")

        probabilities = self._probabilities(image)
        warnings = quality_warnings(image)

        ranked = probabilities
        suggested_crop = None
        crop = crop if crop in CROPS else None
        if crop:
            mask = np.asarray([crop_id_of(name) == crop for name in self.class_names])
            crop_mass = float(probabilities[mask].sum())
            overall_crop = crop_id_of(self.class_names[int(np.argmax(probabilities))])
            if crop_mass < 0.30 and overall_crop != crop:
                # The photo does not look like the crop the user picked.
                warnings.append("crop_mismatch")
                suggested_crop = overall_crop
            if crop_mass > 0:
                ranked = np.where(mask, probabilities, 0.0) / crop_mass

        order = np.argsort(ranked)[::-1]
        top_index = int(order[0])
        raw_label = self.class_names[top_index]
        confidence = float(ranked[top_index] * 100)

        if confidence >= HIGH_CONFIDENCE:
            certainty = "high"
        elif confidence >= LOW_CONFIDENCE:
            certainty = "medium"
        else:
            certainty = "low"
        if "crop_mismatch" in warnings or "no_leaf" in warnings:
            certainty = "low"

        details = get_info(raw_label)
        alternatives = []
        for index in order[1:3]:
            share = float(ranked[int(index)] * 100)
            if share < 3.0:
                continue
            other = get_info(self.class_names[int(index)])
            alternatives.append(
                {
                    "raw_class": self.class_names[int(index)],
                    "confidence": round(share, 1),
                    "title": {language: other["info"][language]["title"] for language in other["info"]},
                }
            )

        english = details["info"]["en"]
        result = {
            "raw_class": raw_label,
            "crop": details["crop_id"],
            "is_healthy": is_healthy(raw_label),
            "category": "Healthy" if is_healthy(raw_label) else "Disease",
            "disease": english["title"],
            "confidence": round(confidence, 2),
            "certainty": certainty,
            "severity": details["severity"],
            "type": details["type"],
            "info": details["info"],
            "treatment": " ".join(english["steps"]),
            "prevention": " ".join(english["prevention"]),
            "alternatives": alternatives,
            "warnings": warnings,
            "suggested_crop": suggested_crop,
            "selected_crop": crop,
            "modelLoaded": True,
            "model": self.model_name,
        }
        result["curable"] = details["curable"]
        result["related"] = self._related(raw_label, probabilities)
        return result, np.asarray(ranked, dtype=np.float64)

    def _related(self, raw_label, probabilities, limit=3):
        """Other diseases of the same crop, most similar-looking first, so the farmer can compare the signs."""
        crop = crop_id_of(raw_label)
        others = [
            (float(probabilities[index]), name)
            for index, name in enumerate(self.class_names)
            if name != raw_label and crop_id_of(name) == crop and not is_healthy(name)
        ]
        related = []
        for _, name in sorted(others, reverse=True)[:limit]:
            info = get_info(name)["info"]
            related.append(
                {
                    "raw_class": name,
                    "title": {language: info[language]["title"] for language in info},
                    "symptoms": {language: info[language]["symptoms"] for language in info},
                }
            )
        return related

    def _read_image(self, image_file):
        try:
            stream = getattr(image_file, "stream", image_file)
            image = Image.open(stream)
            # Phone cameras store rotation in EXIF; apply it so the model sees the leaf upright.
            image = ImageOps.exif_transpose(image)
            return image.convert("RGB")
        except (UnidentifiedImageError, OSError, ValueError) as exc:
            raise ValueError("The uploaded file is not a valid image.") from exc

    def _probabilities(self, image):
        if self.model_kind == "sklearn":
            from image_features import extract_image_features

            features = extract_image_features(image).reshape(1, -1)
            return np.asarray(self.model.predict_proba(features)[0], dtype=np.float64)

        # Three views of the photo (whole, zoomed-in centre, mirrored) are averaged for stability.
        square = center_square(image)
        zoomed = center_square(image, keep=0.8)
        views = [square, zoomed, ImageOps.mirror(square)]
        batch = np.stack([self._to_tensor(view) for view in views])
        logits = self.model.run(None, {self.model.get_inputs()[0].name: batch})[0].astype(np.float64)
        return softmax(logits / self.temperature).mean(axis=0)

    def _to_tensor(self, image):
        resized = image.resize((self.image_size, self.image_size), Image.BILINEAR)
        array = np.asarray(resized, dtype=np.float32) / 255.0
        array = (array - self.mean) / self.std
        return array.transpose(2, 0, 1)


def center_square(image, keep=1.0):
    width, height = image.size
    side = int(min(width, height) * keep)
    left = (width - side) // 2
    top = (height - side) // 2
    return image.crop((left, top, left + side, top + side))


def softmax(logits):
    shifted = logits - logits.max(axis=1, keepdims=True)
    exp = np.exp(shifted)
    return exp / exp.sum(axis=1, keepdims=True)


def photo_stats(image):
    """Brightness (0-255), sharpness (edge strength) and share of leaf-coloured pixels."""
    small = image.copy()
    small.thumbnail((384, 384))
    gray = small.convert("L")
    brightness = float(np.asarray(gray, dtype=np.float32).mean())
    edges = np.asarray(gray.filter(ImageFilter.FIND_EDGES), dtype=np.float32)[2:-2, 2:-2]
    sharpness = float(edges.std())

    hsv = np.asarray(small.convert("HSV"), dtype=np.float32)
    hue = hsv[:, :, 0] * (360.0 / 255.0)
    saturation = hsv[:, :, 1]
    value = hsv[:, :, 2]
    # Yellow to blue-green hues with some colour in them: living or yellowing leaf tissue.
    # (Skin, soil, paper, walls and sky fall outside this range.)
    plant = (hue >= 35) & (hue <= 200) & (saturation >= 25) & (value >= 30)
    return brightness, sharpness, float(plant.mean())


def quality_warnings(image):
    brightness, sharpness, plant_fraction = photo_stats(image)
    warnings = []
    if brightness < MIN_BRIGHTNESS:
        warnings.append("too_dark")
    elif brightness > MAX_BRIGHTNESS:
        warnings.append("too_bright")
    if sharpness < MIN_SHARPNESS:
        warnings.append("blurry")
    if plant_fraction < MIN_PLANT_FRACTION:
        warnings.append("no_leaf")
    return warnings


def format_label(label):
    return get_info(label)["info"]["en"]["title"]
