# CardioRespire AI — Python Backend

FastAPI inference backend for the custom TensorFlow/Keras 2D CNN described in the supplied CNN training plan.

## What is implemented

- `GET /` — API information
- `GET /health` — API and model-file status
- `POST /predict/spectrogram` — inference from a `.npy` Mel spectrogram
- `POST /predict/audio` — reserved WAV endpoint; intentionally returns `501` until the exact training preprocessing is connected
- Interactive API docs at `/docs`

## Model contract

The supplied plan specifies:

- Input tensor: `64 × 469 × 1`
- Output: one sigmoid probability for class `1` (Abnormal)
- Class `0`: Normal
- Class `1`: Abnormal
- Initial decision threshold: `0.5`
- Model artifact expected at `models/best_physionet_cnn.keras`

The spectrogram endpoint accepts `.npy` arrays shaped `(64, 469)` or `(64, 469, 1)`. It does not apply extra scaling or resizing. Supply arrays processed exactly like the training arrays.

## Setup (Windows PowerShell)

```powershell
cd cardiorespire_backend
py -m venv .venv
.venv\Scripts\Activate.ps1
python -m pip install --upgrade pip
pip install -r requirements.txt
```

Place the trained model here:

```text
models/best_physionet_cnn.keras
```

Start the server:

```powershell
uvicorn main:app --reload --host 127.0.0.1 --port 8000
```

Open:

- API docs: http://127.0.0.1:8000/docs
- Health: http://127.0.0.1:8000/health

## Test with a prepared spectrogram

Use a single spectrogram extracted from the same preprocessing pipeline as the training arrays. Save it as `sample.npy`, shape `(64,469)` or `(64,469,1)`.

```powershell
curl.exe -X POST "http://127.0.0.1:8000/predict/spectrogram" `
  -F "file=@sample.npy"
```

Example response structure:

```json
{
  "prediction": "Normal",
  "class_id": 0,
  "abnormal_probability": 0.21,
  "normal_probability": 0.79,
  "threshold": 0.5,
  "model": "best_physionet_cnn.keras",
  "note": "Experimental classification only. Not a clinical diagnosis."
}
```

The values above are illustrative only, not actual model results.

## Important: WAV preprocessing is not guessed

The training plan says the full-recording spectrograms were resized to `64 × 469`, but also says the resizing and input scaling still need review. It does not specify all parameters needed to reproduce WAV-to-Mel conversion (sample rate, filter design, Mel settings, dB reference, resizing implementation and scaling statistics).

For that reason, `/predict/audio` is deliberately disabled rather than generating inputs that may differ from training. Before enabling it:

1. Finalize and document the preprocessing used to regenerate both training and validation arrays.
2. Save that preprocessing as a reusable Python function.
3. Use the exact same function for incoming WAV recordings.
4. Test that the produced tensor has shape `(64,469,1)` and the same numerical scale as training inputs.
5. Only then connect it to `/predict/audio`.

## Suggested project layout

```text
cardiorespire_backend/
├── main.py
├── requirements.txt
├── .env.example
├── README.md
├── models/
│   └── best_physionet_cnn.keras
└── results/
```

## Research and safety note

This is an experimental heart-sound classification prototype. It is not clinically validated and must not be used as a replacement for professional medical assessment. Accuracy and other metrics must be reported only after the model is trained and evaluated using the protocol in the project plan.
