import os
import socket
import sys
import threading
import webbrowser
from pathlib import Path

from flask import Flask, Response, jsonify, request, send_from_directory
from flask_cors import CORS

from fusion import fuse
from gemini_client import GeminiAdvisor, GeminiError
from model_utils import ModelNotReady, PredictionService
from treatments import CROPS, LANGUAGES

FRONTEND_DIST = Path(__file__).resolve().parent.parent / "frontend" / "dist"


def port_is_free(port):
    with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as probe:
        try:
            probe.bind(("0.0.0.0", port))
            return True
        except OSError:
            return False


def choose_port():
    """Use --port N or the PORT variable if given; otherwise the first free port from a short list."""
    if "--port" in sys.argv:
        return int(sys.argv[sys.argv.index("--port") + 1])
    if os.environ.get("PORT"):
        return int(os.environ["PORT"])
    for candidate in (5000, 5050, 5500, 8000, 8080, 8888):
        if port_is_free(candidate):
            return candidate
    return 5000


PORT = choose_port()


def listen_addresses(port):
    """Listen on IPv4 and, when the PC supports it, IPv6.

    Windows resolves "localhost" to the IPv6 address first; without an IPv6 listener every
    request from this computer's own browser waits for a fallback before it connects.
    """
    addresses = f"0.0.0.0:{port}"
    try:
        with socket.socket(socket.AF_INET6, socket.SOCK_STREAM) as probe:
            probe.setsockopt(socket.IPPROTO_IPV6, socket.IPV6_V6ONLY, 1)
            probe.bind(("::", port))
        addresses += f" [::]:{port}"
    except (OSError, AttributeError):
        pass  # no IPv6 on this PC: IPv4 alone still works
    return addresses

app = Flask(__name__, static_folder=None)
app.config["MAX_CONTENT_LENGTH"] = 25 * 1024 * 1024  # phone photos can be large
CORS(app)

def load_env_file():
    """Read KEY=value lines from backend/.env (where set_gemini_key.bat stores the Gemini key)."""
    env_file = Path(__file__).resolve().parent / ".env"
    if not env_file.exists():
        return
    for line in env_file.read_text(encoding="utf-8-sig").splitlines():
        line = line.strip()
        if line and not line.startswith("#") and "=" in line:
            key, _, value = line.partition("=")
            os.environ.setdefault(key.strip(), value.strip().strip('"').strip("'"))


load_env_file()
prediction_service = PredictionService(model_path=os.environ.get("MODEL_PATH"))
advisor = GeminiAdvisor()


def lan_ip():
    """IP address of this computer on the local Wi-Fi/network (None when offline)."""
    probe = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
    try:
        probe.connect(("10.255.255.255", 1))  # no packet is sent for UDP connect
        address = probe.getsockname()[0]
        return None if address.startswith("127.") else address
    except OSError:
        return None
    finally:
        probe.close()


def phone_url():
    address = lan_ip()
    return f"http://{address}:{PORT}" if address else None


@app.get("/api/health")
@app.get("/health")
def health():
    return jsonify(
        {
            "status": "ok",
            "model_loaded": prediction_service.model_loaded,
            "model_error": prediction_service.model_error,
            "model": prediction_service.model_name,
            "validation_accuracy": prediction_service.validation_accuracy,
            "classes": len(prediction_service.class_names),
            "phone_url": phone_url(),
            "online": {"enabled": advisor.enabled, "model": advisor.model},
        }
    )


@app.post("/api/predict")
@app.post("/predict")
def predict():
    if "image" not in request.files:
        return jsonify({"error": "Upload an image file using the 'image' field.", "code": "no_image"}), 400

    image_file = request.files["image"]
    if not image_file.filename:
        return jsonify({"error": "The uploaded image is empty.", "code": "no_image"}), 400

    try:
        result = prediction_service.predict(image_file, crop=request.form.get("crop") or None)
        return jsonify(result)
    except ModelNotReady as exc:
        return jsonify({"error": str(exc), "code": "model_missing"}), 503
    except ValueError as exc:
        return jsonify({"error": str(exc), "code": "bad_image"}), 400
    except Exception:
        app.logger.exception("Prediction failed")
        return jsonify({"error": "Prediction failed. Check the backend logs for details.", "code": "server"}), 500


@app.post("/api/second-opinion")
def second_opinion():
    """Optional online check: ask Google Gemini too and mix its opinion with the offline result."""
    if not advisor.enabled:
        return jsonify({"error": "The online check is not set up on this computer.", "code": "online_disabled"}), 503
    if "image" not in request.files or not request.files["image"].filename:
        return jsonify({"error": "Upload an image file using the 'image' field.", "code": "no_image"}), 400

    lang = request.form.get("lang")
    lang = lang if lang in LANGUAGES else "en"
    crop = request.form.get("crop")
    crop = crop if crop in CROPS else None

    try:
        image = prediction_service._read_image(request.files["image"])
        local, scores = prediction_service.analyse(image, crop=crop)
        # Gemini is deliberately NOT told what the offline model guessed, so its vote is independent.
        opinion = advisor.second_opinion(
            image,
            lang=lang,
            class_names=prediction_service.class_names,
            crop=CROPS[crop]["en"] if crop else None,
        )
    except ModelNotReady as exc:
        return jsonify({"error": str(exc), "code": "model_missing"}), 503
    except ValueError as exc:
        return jsonify({"error": str(exc), "code": "bad_image"}), 400
    except GeminiError as exc:
        app.logger.warning("Online check failed (%s): %s", exc.code, exc)
        return jsonify({"error": str(exc), "code": f"online_{exc.code}"}), 502
    except Exception:
        app.logger.exception("Online check failed")
        return jsonify({"error": "The online check failed.", "code": "online_service"}), 502

    # One combined answer: the web app replaces the offline result with it.
    result = fuse(local, scores, prediction_service.class_names, opinion, selected_crop=crop)
    return jsonify({"result": result, "combined": result["combined"], "opinion": opinion})


@app.get("/api/qr.svg")
def qr_code():
    """QR code of the phone address so a farmer can open the app by scanning the PC screen."""
    url = phone_url()
    if not url:
        return jsonify({"error": "This computer is not connected to a network."}), 404
    import io

    import segno

    buffer = io.BytesIO()
    segno.make(url, error="m").save(buffer, kind="svg", scale=6, border=2, dark="#153d1d")
    return Response(buffer.getvalue(), mimetype="image/svg+xml", headers={"Cache-Control": "no-store"})


@app.errorhandler(413)
def too_large(_error):
    return jsonify({"error": "The photo is too large (limit 25 MB).", "code": "too_large"}), 413


@app.get("/")
@app.get("/<path:path>")
def frontend(path="index.html"):
    """Serve the built web app so everything runs from one address."""
    if not (FRONTEND_DIST / "index.html").exists():
        return (
            "The web app has not been built yet. Run start.bat, or run 'npm install' and "
            "'npm run build' inside the frontend folder.",
            503,
        )
    if (FRONTEND_DIST / path).is_file():
        return send_from_directory(FRONTEND_DIST, path)
    return send_from_directory(FRONTEND_DIST, "index.html")  # React Router pages


def print_banner():
    local = f"http://localhost:{PORT}"
    phone = phone_url()
    print()
    print("=" * 62)
    print("  PlantDx - Plant Disease Detection is running")
    print("=" * 62)
    print(f"  On this computer : {local}")
    if phone:
        print(f"  On a phone       : {phone}")
        print("                     (phone must be on the same Wi-Fi)")
    else:
        print("  On a phone       : connect this computer to Wi-Fi first")
    if prediction_service.model_loaded:
        accuracy = prediction_service.validation_accuracy
        shown = f"{accuracy * 100:.2f}%" if accuracy else "unknown"
        print(f"  Model            : {prediction_service.model_name} (test accuracy {shown})")
    else:
        print(f"  MODEL PROBLEM    : {prediction_service.model_error}")
    if advisor.enabled:
        print("  Online AI check  : ON  (photos are also sent to Google Gemini)")
    else:
        print("  Online AI check  : off (run set_gemini_key.bat to turn it on)")
    print("  Keep this window open. Press Ctrl+C to stop.")
    print("=" * 62)
    print(flush=True)


if __name__ == "__main__":
    print_banner()
    if os.environ.get("FLASK_ENV") == "development":
        app.run(host="0.0.0.0", port=PORT, debug=True)
    else:
        from waitress import serve

        if os.environ.get("PLANTDX_NO_BROWSER") != "1" and "--no-browser" not in sys.argv:
            threading.Timer(1.5, webbrowser.open, args=[f"http://localhost:{PORT}"]).start()
        serve(app, listen=listen_addresses(PORT), threads=6)
