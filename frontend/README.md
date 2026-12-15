# CardioRespire AI — Frontend Demo

A responsive, browser-only frontend for a heart and lung sound classification project, inspired by the uploaded HLS-CMDS dataset descriptor.

## Run it
1. Extract the ZIP file.
2. Open `index.html` in a modern browser.
3. Open **Sound Analyzer**, choose an audio recording, play it, select its type/location, and click **Prepare recording**.

No build tools or package installation are required.

## What's included
- Overview dashboard
- WAV/audio file selection and drag-and-drop
- Local audio playback
- Illustrative waveform preview
- Recording type and chest-location fields
- Session-only history table
- Responsive layout for desktop and mobile

## Important limitations
This is frontend-only. It does **not** run a trained AI model, detect diseases, or generate prediction/confidence scores. The waveform is illustrative, not calculated from the audio samples. A backend API and trained audio-classification model must be connected for genuine predictions.

## Suggested backend integration
Create an API endpoint such as `POST /api/predict` that accepts the audio file plus metadata and returns a JSON response, for example:
```json
{
  "predicted_class": "wheezing",
  "confidence": 0.91,
  "model_version": "your-model-version"
}
```
Update `script.js` to send the file to that endpoint with `FormData`, then render the actual response. Do not present model output as a medical diagnosis; validate the system appropriately before any clinical use.

## Dataset context
The HLS-CMDS descriptor describes 535 WAV recordings grouped as heart-sound, lung-sound, and mixed heart/lung recordings, with CSV metadata. The dataset includes normal and abnormal sound categories. Check the original dataset's CSV files and labels when implementing your training pipeline.
