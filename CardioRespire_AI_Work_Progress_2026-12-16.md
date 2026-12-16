# CardioRespire AI – Daily Work Progress
**Date:** 16 December 2026  
**Project:** AI-Based Heart Sound Classification  
**Dataset:** PhysioNet/CinC 2016

## 1. Work completed today

### A. Training and validation data verification
Loaded the prepared NumPy datasets successfully using Python and NumPy.

| Dataset | Feature shape | Label shape | Recordings |
|---|---|---|---:|
| Training | `(3240, 64, 469, 1)` | `(3240,)` | 3,240 |
| Separate validation | `(301, 64, 469, 1)` | `(301,)` | 301 |

**Label distribution**

| Dataset | Normal (0) | Abnormal (1) |
|---|---:|---:|
| Training | 2,575 | 665 |
| Separate validation | 150 | 151 |

**Data checks**
- Feature data type: `float32`
- NaN values: 0 in training and validation features
- Dataset loading completed successfully.

### B. CNN architecture preparation
Reviewed and updated `build_cnn.py` so the model can be imported by the training script through a `build_model()` function.

The custom 2D CNN contains:
1. Input layer: `(64, 469, 1)`
2. Three convolution blocks with 32, 64 and 128 filters
3. Batch normalization after each convolution
4. Max pooling after each block
5. Global average pooling
6. Dense layer with 64 neurons and L2 regularization
7. Dropout layer with rate `0.5`
8. Sigmoid output layer for binary classification

**Compilation configuration**
- Optimizer: Adam
- Learning rate: `0.001`
- Loss: Binary cross-entropy
- Metric: Accuracy

**Model summary verification**
- Total parameters: 101,889
- Trainable parameters: 101,441
- Non-trainable parameters: 448

The model summary was generated successfully.

### C. Python environment and library setup
Installed/checked the required machine-learning libraries in the project virtual environment:
- TensorFlow
- NumPy
- Pandas
- Matplotlib
- Scikit-learn

VS Code/Pylance displayed TensorFlow source-resolution warnings. The Python environment and interpreter were checked because these warnings can be caused by VS Code selecting a different interpreter. The warnings should be distinguished from actual Python import errors.

### D. CNN training execution
- Prepared `train_cnn.py` to load the training data, create an 80:20 stratified split, calculate class weights, train the CNN and save training history and plots.
- Ran the training script and obtained training output.

**Note:** The detailed epoch logs and final metric values were not included in the progress information available for this report. Therefore, no training accuracy, validation accuracy, loss, best epoch or model-performance claim is recorded here.

## 2. Current project status

| Phase / Task | Status |
|---|---|
| PhysioNet dataset collection | Completed |
| Audio preprocessing and spectrogram generation | Completed |
| Binary label encoding | Completed |
| CNN input preparation | Completed |
| Training and separate validation data checks | Completed |
| CNN architecture implementation | Completed |
| CNN model compilation and summary verification | Completed |
| Training script preparation | Completed |
| CNN training run | Executed; detailed results need recording |
| Review training/validation curves | Pending |
| Final evaluation on the separate 301 recordings | Pending |
| Backend development with FastAPI | Planned |
| Frontend/backend integration | Planned |

## 3. Next work plan

### Step 1 – Review the training output
Record and inspect:
- Number of epochs completed
- Training loss and accuracy
- Internal validation loss and accuracy
- Best epoch and checkpoint saved
- Whether early stopping or learning-rate reduction was triggered

### Step 2 – Inspect training curves
Review the accuracy and loss plots for:
- Overfitting
- Underfitting
- Unstable training
- Divergence between training and internal validation performance

### Step 3 – Evaluate the selected model
Use the separate validation dataset (`X_val_cnn.npy` and `y_val_encoded.npy`) only for final evaluation after model selection.

Calculate:
- Accuracy
- Precision
- Sensitivity / recall
- Specificity
- F1-score
- ROC-AUC
- Confusion matrix

Pay particular attention to false-negative predictions.

### Step 4 – Save the evaluation artifacts
Prepare:
- Classification report
- Confusion matrix plot
- ROC curve
- Final evaluation summary

### Step 5 – Move to backend development
After reviewing model performance, build the FastAPI backend to accept an audio recording, apply the exact same preprocessing used during training, run inference with the saved model, and return the prediction.

## 4. Important technical notes

- Keep the 301-recording validation dataset separate from model training and model-selection decisions.
- The preprocessing used for uploaded recordings must match the training preprocessing, including sample-rate handling, spectrogram generation, dimensions and normalization.
- Check for patient/source-level overlap between training and validation recordings if suitable identifiers are available.
- A model prediction is an experimental screening-support result, not a clinical diagnosis. The system is not clinically validated.

## 5. Summary

Today's work advanced CardioRespire AI from prepared CNN inputs and a verified model architecture to execution of the CNN training pipeline. The next priority is to inspect the actual training logs and plots, then evaluate the selected model on the separate validation dataset. Backend implementation should follow once the model's performance has been reviewed.
