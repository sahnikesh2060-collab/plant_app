# PlantDx – Plant Disease Detection System

Take a photo of a plant leaf and get the likely disease, how sure the app is, and clear steps to treat and
prevent it – in **English, Hindi or Nepali**, on a computer or a phone, **without internet**.

- Dataset: [New Plant Diseases Dataset (Kaggle)](https://www.kaggle.com/datasets/vipoooool/new-plant-diseases-dataset)
- Original project: <https://github.com/RIT8603/Plant-Disease-Detection-System>

---

## Start the app (Windows)

1. Double-click **`start.bat`**.
   The first run installs what is needed; after that it starts in a few seconds.
2. The browser opens at <http://localhost:5000> (if that port is busy the app picks another one and shows
   the address in the black window).
3. Keep the black window open while you use the app. Close it (or press `Ctrl+C`) to stop.

### Use it on a phone

1. Connect the phone to the **same Wi-Fi** as the computer.
2. On the computer, open the app's home page – it shows a **QR code** and an address such as
   `http://192.168.1.20:5000`.
3. Scan the code with the phone camera (or type the address in the phone browser).
4. Tap **Check plant → Take photo**.

If the phone cannot open the page, Windows Firewall is blocking it: when Windows asks
"Allow Python to communicate on private networks?" choose **Allow**.

## How a farmer uses it

1. **Choose the crop** (or "Not sure").
2. **Take a photo of one leaf** – daylight, plain background, the leaf filling the picture.
3. **Read or listen to the result**: disease name, how sure the app is, what to do now, how to prevent it.

The app says **"Not sure – please take another photo"** instead of guessing when the photo is dark,
blurry, not a leaf, or the model's confidence is low.

## Languages

English, Hindi (हिंदी) and Nepali (नेपाली), chosen from the picker at the top of every page. On a first
visit the app follows the browser language, and starts in Nepali on devices set to Nepal time.
The "Listen" button appears only when the device has a voice for the chosen language.

The Hindi and Nepali advice was machine-written and has not been reviewed by an agronomist or a native
speaker – have someone check it before farmers rely on it. To add a language, copy
`backend/treatments_ne.py` and add a block to `frontend/src/i18n.jsx`.

## Online double-check (optional – Google Gemini)

The offline model always answers first, instantly. If you add a Google Gemini API key, the app also asks
Gemini and **mixes the two into one answer** – the farmer sees a single result, not two.

How they are mixed (`backend/fusion.py`):

| Situation | The one answer shown |
| --- | --- |
| Both name the same disease | That disease, with higher certainty |
| They name different diseases the app knows | Gemini's vote is added to the offline scores; the higher total wins, certainty drops, the other is listed under "It could also be" |
| Gemini names a crop the offline model was never trained on, and the farmer chose "Not sure" for the crop | Gemini's answer and advice, marked as AI-written and never "Very sure" |
| Same, but the farmer chose one of the 14 crops | The offline answer, with lower certainty |
| Gemini sees no plant | "Not sure – take another photo" |
| Gemini unavailable (no internet, usage limit) | The offline answer, with a one-line note |

Gemini is not told what the offline model guessed, so its vote is independent. Gemini alone can never make
the answer "Very sure": in a live check the offline model was right more often on the crops it knows.

1. Get a key at <https://aistudio.google.com/apikey>.
2. Double-click **`set_gemini_key.bat`** and paste the key. It is saved in `backend/.env`, which git ignores.
3. Restart the app.

What to know:

- When the "Also ask the online AI" box on the check page is ticked, **the photo is sent to Google** over the
  internet. Unticked, or with no key, nothing leaves the computer.
- **Free keys are small.** Measured on 25 Nov 2026, a free-tier key allowed 20 requests per day per model
  group (3.8/3.7 Flash share one allowance, 3.6/3.5 Flash another), so at most about 40 photos a day before the
  app drops to the lighter Flash-Lite models (requests that fail because a model is overloaded may count too). For daily use by several farmers, turn on billing for the
  key's Google project – Google then charges per request, so check its price list first.
- The app tries the newest Flash model first and falls back to older ones when a model is overloaded or
  out of allowance. When none can answer, the card says the online check is unavailable.
- In a live test on 10 dataset photos Gemini matched the correct label 8 times; the offline model was right
  on all 10. Treat Gemini as a second opinion, most useful for crops the offline model does not know.
- Advice for the 38 known classes always comes from the app's own text (`treatments.py`). Only when Gemini's
  answer is used for an unknown crop or problem is the advice AI-written, and the app says so.
- Without internet a one-line note says the online check is unavailable and the offline result still works.
- The model is picked automatically (newest Gemini Flash). Set `GEMINI_MODEL` in `backend/.env` to pin one.

## What it knows

14 crops, 38 classes (26 diseases + 12 healthy):
apple, blueberry, cherry, corn (maize), grape, orange, peach, bell pepper, potato, raspberry, soybean,
squash, strawberry, tomato.

**Limits – please read**

- It only knows the crops above. A leaf from any other crop gets a wrong answer.
- The dataset photos are single leaves on a plain background. Field photos with many leaves, soil or
  shadows are harder; that is why the app asks for one leaf on a plain background.
- It is a helper, not a replacement for an agriculture expert. Confirm serious problems before spending
  money on chemicals, and always follow the pesticide label.

## Model and results

| | Original model | Current model |
| --- | --- | --- |
| Type | scikit-learn SGD on handcrafted features | EfficientNet-B0 CNN (transfer learning, PyTorch → ONNX) |
| Validation accuracy (17,572 images) | 84.77% | **99.69%** |

Checked through the app's own prediction pipeline: 33 of 33 photos in the dataset's `test` folder correct,
about 50 ms per photo on a laptop CPU. The weakest class is corn gray leaf spot (93.7% recall); all
others are above 97.8%.

Training data: 70,295 images, 38 classes. Validation: 17,572 images the model never saw in training.
Per-class results are stored in `backend/models/plant_disease_cnn.json`.

The app loads `backend/models/plant_disease_cnn.onnx` with ONNX Runtime (CPU, no GPU needed to run).
If that file is missing it falls back to the original `plant_disease_model.pkl`.

## Project structure

```text
start.bat                      one-click launcher (Windows)
backend/
  app.py                       Flask server: API + serves the built web app
  model_utils.py               loads the model, photo quality checks, prediction
  gemini_client.py             optional online check (Google Gemini)
  fusion.py                    mixes the offline and online results into one answer
  treatments.py                advice for all 38 classes (English + Hindi)
  treatments_ne.py             the same advice in Nepali
  train_cnn.py                 trains the CNN and exports ONNX
  train_pkl_model.py           original scikit-learn trainer
  models/                      plant_disease_cnn.onnx / .json (+ original .pkl)
frontend/                      React + Vite + Tailwind web app
Dataset/                       Kaggle dataset (not committed)
```

## Manual setup

```bash
# backend
cd backend
python -m venv .venv
.venv\Scripts\activate            # macOS/Linux: source .venv/bin/activate
pip install -r requirements.txt

# frontend (build once)
cd ../frontend
npm install
npm run build

# run
cd ..
python backend/app.py
```

For frontend development run `python backend/app.py` and, in another terminal, `npm run dev` inside
`frontend/` (API calls are proxied to port 5000).

## Retraining the model

1. Download the dataset zip from Kaggle (no account needed):

   ```bash
   curl -L -o Dataset/new-plant-diseases-dataset.zip https://www.kaggle.com/api/v1/datasets/download/vipoooool/new-plant-diseases-dataset
   ```

   Extract it so that this folder exists:
   `Dataset/New Plant Diseases Dataset(Augmented)/New Plant Diseases Dataset(Augmented)/train`

2. Install the training packages (an NVIDIA GPU is strongly recommended):

   ```bash
   pip install torch torchvision --index-url https://download.pytorch.org/whl/cu121
   pip install -r backend/requirements-train.txt
   ```

3. Train:

   ```bash
   python backend/train_cnn.py --data-root "Dataset/New Plant Diseases Dataset(Augmented)/New Plant Diseases Dataset(Augmented)"
   ```

   Useful options: `--epochs 4`, `--batch-size 32`, `--arch mobilenet_v3_large`, `--amp` (RTX cards only).
   Restart the app afterwards so it loads the new model.

## API

| Method | Path | Purpose |
| --- | --- | --- |
| `GET` | `/api/health` | model status, accuracy, phone address |
| `POST` | `/api/predict` | form fields: `image` (photo), optional `crop` (e.g. `tomato`) |
| `GET` | `/api/qr.svg` | QR code of the phone address |

`/health` and `/predict` still work for older clients.

Example `/api/predict` response (shortened):

```json
{
  "raw_class": "Tomato___Early_blight",
  "disease": "Tomato – Early blight",
  "confidence": 98.4,
  "certainty": "high",
  "severity": "medium",
  "type": "fungus",
  "is_healthy": false,
  "info": { "en": { "title": "...", "symptoms": "...", "steps": ["..."], "prevention": ["..."] }, "hi": { }, "ne": { } },
  "alternatives": [],
  "warnings": []
}
```

`certainty` is `high` (≥ 85%), `medium` (60–85%) or `low`. `warnings` may contain `too_dark`,
`too_bright`, `blurry`, `no_leaf`, `crop_mismatch`.

## Acknowledgements

- Kaggle dataset by `vipoooool` (PlantVillage-based)
- Original PlantDx project by RIT8603
- Flask, React, Vite, Tailwind CSS, PyTorch, ONNX Runtime
