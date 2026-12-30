from pathlib import Path
from typing import Any
import io
import os

import numpy as np
from fastapi import FastAPI, File, HTTPException, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

BASE_DIR = Path(__file__).resolve().parent
MODEL_PATH = Path(os.getenv("MODEL_PATH", BASE_DIR / "models" / "best_physionet_cnn.keras"))
EXPECTED_SHAPE = (64, 469, 1)
CLASS_NAMES = {0: "Normal", 1: "Abnormal"}
THRESHOLD = float(os.getenv("DECISION_THRESHOLD", "0.5"))

app = FastAPI(
    title="CardioRespire AI API",
    description=(
        "Experimental heart-sound classification API. "
        "This is a research decision-support prototype, not a medical diagnostic device."
    ),
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=os.getenv("CORS_ORIGINS", "http://localhost:3000,http://127.0.0.1:5500").split(","),
    allow_credentials=True,
    allow_methods=["GET", "POST"],
    allow_headers=["*"],
)

_model = None
_model_load_error = None


def get_model():
    """Load the trained Keras model once, on the first prediction request."""
    global _model, _model_load_error
    if _model is not None:
        return _model
    if _model_load_error:
        raise RuntimeError(_model_load_error)
    if not MODEL_PATH.is_file():
        raise RuntimeError(
            f"Trained model not found at '{MODEL_PATH}'. "
            "Train the CNN and place best_physionet_cnn.keras in the models/ folder."
        )
    try:
        import tensorflow as tf
        _model = tf.keras.models.load_model(MODEL_PATH)
        return _model
    except Exception as exc:
        _model_load_error = f"Could not load model: {exc}"
        raise RuntimeError(_model_load_error) from exc


def validate_spectrogram(array: np.ndarray) -> np.ndarray:
    """Validate a preprocessed Mel spectrogram; do not silently rescale it."""
    if array.dtype.kind not in "fiu":
        raise ValueError("Spectrogram must contain numeric values.")
    array = array.astype(np.float32, copy=False)

    if array.shape == (64, 469):
        array = array[..., np.newaxis]
    if array.shape != EXPECTED_SHAPE:
        raise ValueError(
            f"Expected spectrogram shape (64, 469) or {EXPECTED_SHAPE}; got {array.shape}."
        )
    if not np.isfinite(array).all():
        raise ValueError("Spectrogram contains NaN or infinite values.")
    return np.expand_dims(array, axis=0)


class PredictionResponse(BaseModel):
    prediction: str
    class_id: int
    abnormal_probability: float
    normal_probability: float
    threshold: float
    model: str
    note: str


@app.get("/")
def root():
    return {
        "name": "CardioRespire AI",
        "status": "running",
        "docs": "/docs",
        "disclaimer": "Experimental screening support only; not a medical diagnosis.",
    }


@app.get("/health")
def health():
    return {
        "api": "ok",
        "model_file_exists": MODEL_PATH.is_file(),
        "model_path": str(MODEL_PATH),
        "model_loaded": _model is not None,
        "decision_threshold": THRESHOLD,
    }


@app.post("/predict/spectrogram", response_model=PredictionResponse)
async def predict_spectrogram(file: UploadFile = File(...)):
    """
    Accepts a .npy file containing the exact preprocessed spectrogram used
    by the CNN training pipeline: (64,469) or (64,469,1).
    """
    if not file.filename or not file.filename.lower().endswith(".npy"):
        raise HTTPException(status_code=415, detail="Upload a .npy spectrogram file.")
    raw = await file.read()
    if len(raw) > 20 * 1024 * 1024:
        raise HTTPException(status_code=413, detail="File is too large (20 MB limit).")

    try:
        array = np.load(io.BytesIO(raw), allow_pickle=False)
        model_input = validate_spectrogram(array)
    except Exception as exc:
        raise HTTPException(status_code=400, detail=f"Invalid spectrogram: {exc}") from exc

    try:
        model = get_model()
        output: Any = model.predict(model_input, verbose=0)
        abnormal_probability = float(np.asarray(output).reshape(-1)[0])
    except RuntimeError as exc:
        raise HTTPException(status_code=503, detail=str(exc)) from exc
    except Exception as exc:
        raise HTTPException(status_code=500, detail=f"Inference failed: {exc}") from exc

    if not 0.0 <= abnormal_probability <= 1.0:
        raise HTTPException(status_code=500, detail="Model output is outside the expected sigmoid range.")

    class_id = 1 if abnormal_probability >= THRESHOLD else 0
    return PredictionResponse(
        prediction=CLASS_NAMES[class_id],
        class_id=class_id,
        abnormal_probability=round(abnormal_probability, 6),
        normal_probability=round(1.0 - abnormal_probability, 6),
        threshold=THRESHOLD,
        model=MODEL_PATH.name,
        note="Experimental classification only. Not a clinical diagnosis.",
    )


@app.post("/predict/audio")
async def predict_audio(file: UploadFile = File(...)):
    """
    Audio endpoint reserved for the project's WAV-to-Mel preprocessing.
    It deliberately refuses to guess preprocessing parameters. Connect the
    exact preprocessing function used to create X_cnn.npy before enabling it.
    """
    if not file.filename or not file.filename.lower().endswith(".wav"):
        raise HTTPException(status_code=415, detail="Upload a WAV heart-sound recording.")
    raise HTTPException(
        status_code=501,
        detail=(
            "Audio inference is not enabled yet. Implement the same filtering, "
            "Mel-spectrogram generation, resizing and scaling used to create "
            "physionet_processed/X_cnn.npy, then connect it to this endpoint. "
            "The training plan marks input normalization/resizing review as pending."
        ),
    )
