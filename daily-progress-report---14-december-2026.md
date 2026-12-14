# AI Cardiopulmonary Sound Classification – Daily Progress Report

**Date:** 14 December 2026\
**Project:** AI Cardiopulmonary Sound Classification\
**Phase:** CNN Architecture Development & Verification

---

## 1. Work Completed Today

### 1.1 CNN Training Data Verification

* Verified the training dataset: **3,240 recordings**.
* Verified the validation dataset: **301 recordings**.
* Confirmed CNN input shape: `(64, 469, 1)`.
* Confirmed data type: `float32`.
* Checked for `NaN` and infinite values — **none found**.

### 1.2 Class Distribution Verification

| Class | Training | Validation |
| :--- | :---: | :---: |
| **Normal** | 2,575 | 150 |
| **Abnormal** | 665 | 151 |
| **Total** | **3,240** | **301** |

### 1.3 CNN Architecture Development

* Created a custom 2D CNN using **TensorFlow**.
* Implemented **three convolutional blocks**.
* Added **Batch Normalization** and **Max Pooling** layers.
* Added **Global Average Pooling**.
* Added **Dense** and **Dropout** layers.
* Implemented a **Sigmoid** output layer for binary classification.

### 1.4 Model Compilation

* **Optimizer:** Adam
* **Loss Function:** Binary Cross-Entropy
* **Metric:** Accuracy

### 1.5 Model Architecture Saved

* **Saved File:** `physionet_cnn.keras`
* **Total Parameters:** 101,889

---

## 2. Current Project Status

| Module | Status |
| :--- | :--- |
| Dataset collection | ✅ Completed |
| Audio preprocessing | ✅ Completed |
| Mel spectrogram generation | ✅ Completed |
| Label encoding | ✅ Completed |
| CNN data preparation | ✅ Completed |
| Data verification | ✅ Completed |
| CNN architecture | ✅ Completed |
| CNN model training | ⏳ Pending |
| Model evaluation | ⏳ Pending |

---

## 3. Next Tasks

1. Spectrogram normalization.
2. Class weight calculation.
3. CNN model training.
4. Performance evaluation using the validation dataset.