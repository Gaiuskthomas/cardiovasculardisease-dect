# CardioRespire AI – CNN Training Run 3

**Project:** CardioRespire AI – AI-Based Heart Sound Classification  
**Dataset:** PhysioNet/CinC 2016  
**Training run:** Run 3  
**Status:** Completed  
**Training date:** 17 December 2026

---

## 1. Objective

Train the custom 2D Convolutional Neural Network (CNN) to classify heart sound recordings into two classes:

- **Normal = 0**
- **Abnormal = 1**

This report records the third CNN training run. The training log was pasted twice in the conversation; it represents one run, not two separate runs.

## 2. Dataset

The prepared training dataset was loaded successfully.

| Dataset | Recordings | Normal | Abnormal |
|---|---:|---:|---:|
| Training dataset | 3,240 | 2,575 | 665 |
| Training subset (80%) | 2,592 | — | — |
| Internal validation subset (20%) | 648 | — | — |
| Separate validation dataset | 301 | 150 | 151 |

**Input shape:** `(64, 469, 1)` per recording  
**Training array shape:** `(3240, 64, 469, 1)`  
**Label array shape:** `(3240,)`

The separate 301-recording validation dataset was not used during this training run. It is reserved for independent evaluation.

## 3. Training configuration

| Parameter | Configuration |
|---|---|
| Model | Custom 2D CNN |
| Framework | TensorFlow / Keras |
| Optimizer | Adam |
| Initial learning rate | 0.001 |
| Loss function | Binary cross-entropy |
| Batch size | 16 |
| Maximum epochs | 50 |
| Epochs completed | 31 |
| Train/internal-validation split | 80% / 20% |
| Split random state | 42 (as configured in the training script) |
| Class imbalance handling | Balanced class weights |
| Early stopping | Patience 8, monitoring `val_loss` |
| Model checkpoint | Best `val_loss` |
| Learning-rate reduction | ReduceLROnPlateau |

### Class weights

| Class | Weight |
|---|---:|
| Normal (0) | 0.629126 |
| Abnormal (1) | 2.436090 |

The higher weight for the Abnormal class compensates for its lower representation in the training data.

## 4. CNN architecture

The CNN contains three convolutional blocks followed by classification layers.

```text
Input: (64, 469, 1)
       |
Conv2D – 32 filters, 3×3, ReLU
       |
Batch Normalization
       |
Max Pooling – 2×2
       |
Conv2D – 64 filters, 3×3, ReLU
       |
Batch Normalization
       |
Max Pooling – 2×2
       |
Conv2D – 128 filters, 3×3, ReLU
       |
Batch Normalization
       |
Max Pooling – 2×2
       |
Global Average Pooling
       |
Dense – 64 neurons, ReLU, L2 regularization
       |
Dropout – 0.5
       |
Dense – 1 neuron, Sigmoid
       |
Normal / Abnormal
```

| Parameter count | Value |
|---|---:|
| Total parameters | 101,889 |
| Trainable parameters | 101,441 |
| Non-trainable parameters | 448 |

## 5. Training results

The run completed 31 of the maximum 50 epochs.

### Best observed metrics

| Metric | Result | Epoch |
|---|---:|---:|
| Highest training accuracy shown | 92.86% | 31 |
| Highest internal validation accuracy | 92.59% | 24 |
| Lowest internal validation loss | 0.2127 | 23 |

### Selected epoch observations

| Epoch | Training accuracy | Training loss | Internal validation accuracy | Internal validation loss | Learning rate |
|---:|---:|---:|---:|---:|---:|
| 1 | 73.26% | 0.6200 | 40.43% | 0.8872 | 0.001 |
| 11 | 85.61% | 0.2949 | 83.64% | 0.2916 | 0.0005 |
| 17 | 86.07% | 0.2535 | 91.67% | 0.2386 | 0.0005 |
| 22 | 87.54% | 0.2263 | 91.82% | 0.2220 | 0.00025 |
| 23 | 89.39% | 0.2128 | 92.44% | **0.2127** | 0.00025 |
| 24 | 90.43% | 0.2061 | **92.59%** | 0.2366 | 0.00025 |
| 31 | **92.86%** | 0.1697 | 87.35% | 0.2666 | 0.000125 |

**Checkpoint selection:** The training script saves the model with the lowest internal validation loss. Based on the supplied log, the best checkpoint was selected at **epoch 23**, with `val_loss = 0.2127`. The epoch 24 checkpoint had the highest internal validation accuracy, but a higher validation loss.

## 6. Training observations

1. Training accuracy increased over the run, reaching 92.86% at epoch 31.
2. Training loss decreased from 0.6200 at epoch 1 to 0.1697 at epoch 31.
3. Internal validation performance improved substantially after the early epochs.
4. Internal validation accuracy and loss fluctuated noticeably between epochs. For example, validation accuracy was 20.68% at epochs 2 and 3, then rose in later epochs.
5. The learning rate was reduced during training as the validation loss plateaued.
6. The CPU instruction message and native-Windows TensorFlow GPU warning are environment messages, not evidence that the training failed. Training completed using the available CPU.

The validation fluctuations should be investigated. Possible areas to inspect include the data pipeline, label alignment, Batch Normalization behaviour, and the composition of the internal split. These logs alone do not establish the cause.

## 7. Saved outputs

The training script reported these output files:

```text
results/
├── best_physionet_cnn.keras
├── training_history.csv
├── accuracy_plot.png
└── loss_plot.png
```

**Best model checkpoint:** `results/best_physionet_cnn.keras`

The checkpoint is selected by minimum internal validation loss. Confirm the file's modification time if multiple runs have written to the same path.

## 8. Comparison with previous runs

| Metric | Training Run 1 | Training Run 3 |
|---|---:|---:|
| Epochs completed | 36 | 31 |
| Highest training accuracy | 92.63% | 92.86% |
| Highest internal validation accuracy | 92.13% | 92.59% |
| Lowest internal validation loss | 0.2259 | 0.2127 |

Run 3 has slightly better observed internal validation metrics than Run 1. This comparison is meaningful only if the data split and training configuration are comparable. These are internal validation results, not results on the separate 301-recording dataset.

## 9. Current project status

| Task | Status |
|---|---|
| PhysioNet dataset preparation | Completed |
| Spectrogram generation and CNN input preparation | Completed |
| Binary label encoding | Completed |
| CNN architecture development | Completed |
| CNN Training Run 1 | Completed |
| CNN Training Run 3 | Completed |
| Training history and plots | Reported as saved |
| Independent evaluation on 301 recordings | Pending |
| Confusion matrix and classification report | Pending |
| ROC curve and ROC-AUC | Pending |
| Backend integration | Planned |

## 10. Next steps

1. Confirm that `results/best_physionet_cnn.keras` is the Run 3 checkpoint.
2. Evaluate this checkpoint on the separate 301-recording validation set.
3. Calculate accuracy, precision, sensitivity/recall, specificity, F1-score and ROC-AUC.
4. Generate a confusion matrix and ROC curve.
5. Inspect the training and loss graphs and investigate the large internal-validation fluctuations.
6. Record the independent evaluation results before deciding whether another training run or model change is necessary.

**Important:** The separate validation set must not be used to repeatedly tune the model. Any model selection and tuning should be based on the training/internal-validation data, with the separate set retained for final evaluation.

## 11. Project limitation

CardioRespire AI is an educational and experimental heart-sound classification project. Its predictions are not a medical diagnosis and the model has not been clinically validated. Performance on this dataset does not establish clinical reliability or suitability for patient care.
