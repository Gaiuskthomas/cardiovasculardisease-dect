Loading dataset...
Dataset loaded: (3240, 64, 469, 1) (3240,)

Splitting dataset...
Training: (2592, 64, 469, 1)
Internal validation: (648, 64, 469, 1)

Calculating class weights...
Class weights: {0: 0.629126213592233, 1: 2.43609022556391}

Building CNN model...
I0000 00:00:1797495001.649492   25008 cpu_feature_guard.cc:227] This TensorFlow binary is optimized to use available CPU instructions in performance-critical operations.
To enable the following instructions: SSE3 SSE4.1 SSE4.2 AVX AVX2 FMA, in other operations, rebuild TensorFlow with the appropriate compiler flags.
WARNING:tensorflow:TensorFlow GPU support is not available on native Windows for TensorFlow >= 2.11. Even if CUDA/cuDNN are installed, GPU will not be used. Please use WSL2 or the TensorFlow-DirectML plugin.
Model: "sequential"
┏━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┳━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┳━━━━━━━━━━━━━━━━━┓
┃ Layer (type)                         ┃ Output Shape                ┃         Param # ┃
┡━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━╇━━━━━━━━━━━━━━━━━━━━━━━━━━━━━╇━━━━━━━━━━━━━━━━━┩
│ conv2d (Conv2D)                      │ (None, 64, 469, 32)         │             320 │
├──────────────────────────────────────┼─────────────────────────────┼─────────────────┤
│ batch_normalization                  │ (None, 64, 469, 32)         │             128 │
│ (BatchNormalization)                 │                             │                 │
├──────────────────────────────────────┼─────────────────────────────┼─────────────────┤
│ max_pooling2d (MaxPooling2D)         │ (None, 32, 234, 32)         │               0 │
├──────────────────────────────────────┼─────────────────────────────┼─────────────────┤
│ conv2d_1 (Conv2D)                    │ (None, 32, 234, 64)         │          18,496 │
├──────────────────────────────────────┼─────────────────────────────┼─────────────────┤
│ batch_normalization_1                │ (None, 32, 234, 64)         │             256 │
│ (BatchNormalization)                 │                             │                 │
├──────────────────────────────────────┼─────────────────────────────┼─────────────────┤
│ max_pooling2d_1 (MaxPooling2D)       │ (None, 16, 117, 64)         │               0 │
├──────────────────────────────────────┼─────────────────────────────┼─────────────────┤
│ conv2d_2 (Conv2D)                    │ (None, 16, 117, 128)        │          73,856 │
├──────────────────────────────────────┼─────────────────────────────┼─────────────────┤
│ batch_normalization_2                │ (None, 16, 117, 128)        │             512 │
│ (BatchNormalization)                 │                             │                 │
├──────────────────────────────────────┼─────────────────────────────┼─────────────────┤
│ max_pooling2d_2 (MaxPooling2D)       │ (None, 8, 58, 128)          │               0 │
├──────────────────────────────────────┼─────────────────────────────┼─────────────────┤
│ global_average_pooling2d             │ (None, 128)                 │               0 │
│ (GlobalAveragePooling2D)             │                             │                 │
├──────────────────────────────────────┼─────────────────────────────┼─────────────────┤
│ dense (Dense)                        │ (None, 64)                  │           8,256 │
├──────────────────────────────────────┼─────────────────────────────┼─────────────────┤
│ dropout (Dropout)                    │ (None, 64)                  │               0 │
├──────────────────────────────────────┼─────────────────────────────┼─────────────────┤
│ dense_1 (Dense)                      │ (None, 1)                   │              65 │
└──────────────────────────────────────┴─────────────────────────────┴─────────────────┘
 Total params: 101,889 (398.00 KB)
 Trainable params: 101,441 (396.25 KB)
 Non-trainable params: 448 (1.75 KB)

Starting CNN training...
Epoch 1/50
162/162 ━━━━━━━━━━━━━━━━━━━━ 67s 391ms/step - accuracy: 0.7323 - loss: 0.6322 - val_accuracy: 0.2068 - val_loss: 1.5246 - learning_rate: 0.0010
Epoch 2/50
162/162 ━━━━━━━━━━━━━━━━━━━━ 62s 381ms/step - accuracy: 0.7901 - loss: 0.4766 - val_accuracy: 0.3318 - val_loss: 1.1430 - learning_rate: 0.0010
Epoch 3/50
162/162 ━━━━━━━━━━━━━━━━━━━━ 63s 386ms/step - accuracy: 0.8156 - loss: 0.4207 - val_accuracy: 0.7809 - val_loss: 0.5430 - learning_rate: 0.0010
Epoch 4/50
162/162 ━━━━━━━━━━━━━━━━━━━━ 62s 383ms/step - accuracy: 0.8241 - loss: 0.3959 - val_accuracy: 0.8426 - val_loss: 0.4816 - learning_rate: 0.0010
Epoch 5/50
162/162 ━━━━━━━━━━━━━━━━━━━━ 62s 384ms/step - accuracy: 0.8395 - loss: 0.3617 - val_accuracy: 0.6636 - val_loss: 0.6904 - learning_rate: 0.0010
Epoch 6/50
162/162 ━━━━━━━━━━━━━━━━━━━━ 62s 380ms/step - accuracy: 0.8329 - loss: 0.3557 - val_accuracy: 0.9028 - val_loss: 0.3283 - learning_rate: 0.0010
Epoch 7/50
162/162 ━━━━━━━━━━━━━━━━━━━━ 63s 386ms/step - accuracy: 0.8495 - loss: 0.3322 - val_accuracy: 0.7299 - val_loss: 0.5495 - learning_rate: 0.0010
Epoch 8/50
162/162 ━━━━━━━━━━━━━━━━━━━━ 62s 383ms/step - accuracy: 0.8337 - loss: 0.3264 - val_accuracy: 0.8241 - val_loss: 0.4427 - learning_rate: 0.0010
Epoch 9/50
162/162 ━━━━━━━━━━━━━━━━━━━━ 60s 373ms/step - accuracy: 0.8407 - loss: 0.3383 - val_accuracy: 0.2392 - val_loss: 1.5045 - learning_rate: 0.0010
Epoch 10/50
162/162 ━━━━━━━━━━━━━━━━━━━━ 59s 366ms/step - accuracy: 0.8345 - loss: 0.3085 - val_accuracy: 0.8302 - val_loss: 0.4264 - learning_rate: 0.0010
Epoch 11/50
162/162 ━━━━━━━━━━━━━━━━━━━━ 59s 366ms/step - accuracy: 0.8461 - loss: 0.3105 - val_accuracy: 0.8904 - val_loss: 0.2710 - learning_rate: 5.0000e-04
Epoch 12/50
162/162 ━━━━━━━━━━━━━━━━━━━━ 94s 579ms/step - accuracy: 0.8542 - loss: 0.2817 - val_accuracy: 0.2469 - val_loss: 1.6615 - learning_rate: 5.0000e-04
Epoch 13/50
162/162 ━━━━━━━━━━━━━━━━━━━━ 93s 577ms/step - accuracy: 0.8445 - loss: 0.2739 - val_accuracy: 0.8580 - val_loss: 0.2690 - learning_rate: 5.0000e-04
Epoch 14/50
162/162 ━━━━━━━━━━━━━━━━━━━━ 83s 511ms/step - accuracy: 0.8692 - loss: 0.2635 - val_accuracy: 0.8951 - val_loss: 0.2865 - learning_rate: 5.0000e-04
Epoch 15/50
162/162 ━━━━━━━━━━━━━━━━━━━━ 82s 507ms/step - accuracy: 0.8696 - loss: 0.2684 - val_accuracy: 0.3086 - val_loss: 1.2777 - learning_rate: 5.0000e-04
Epoch 16/50
162/162 ━━━━━━━━━━━━━━━━━━━━ 81s 498ms/step - accuracy: 0.8646 - loss: 0.2669 - val_accuracy: 0.8457 - val_loss: 0.2694 - learning_rate: 5.0000e-04
Epoch 17/50
162/162 ━━━━━━━━━━━━━━━━━━━━ 78s 481ms/step - accuracy: 0.8665 - loss: 0.2595 - val_accuracy: 0.8673 - val_loss: 0.2718 - learning_rate: 5.0000e-04
Epoch 18/50
162/162 ━━━━━━━━━━━━━━━━━━━━ 84s 495ms/step - accuracy: 0.8654 - loss: 0.2411 - val_accuracy: 0.8765 - val_loss: 0.2706 - learning_rate: 2.5000e-04
Epoch 19/50
162/162 ━━━━━━━━━━━━━━━━━━━━ 76s 467ms/step - accuracy: 0.8750 - loss: 0.2405 - val_accuracy: 0.8735 - val_loss: 0.2771 - learning_rate: 2.5000e-04
Epoch 20/50
162/162 ━━━━━━━━━━━━━━━━━━━━ 70s 432ms/step - accuracy: 0.8846 - loss: 0.2326 - val_accuracy: 0.8904 - val_loss: 0.2359 - learning_rate: 2.5000e-04
Epoch 21/50
162/162 ━━━━━━━━━━━━━━━━━━━━ 77s 475ms/step - accuracy: 0.8858 - loss: 0.2313 - val_accuracy: 0.8966 - val_loss: 0.2273 - learning_rate: 2.5000e-04
Epoch 22/50
162/162 ━━━━━━━━━━━━━━━━━━━━ 78s 482ms/step - accuracy: 0.8862 - loss: 0.2200 - val_accuracy: 0.8349 - val_loss: 0.2977 - learning_rate: 2.5000e-04
Epoch 23/50
162/162 ━━━━━━━━━━━━━━━━━━━━ 69s 400ms/step - accuracy: 0.8877 - loss: 0.2340 - val_accuracy: 0.8179 - val_loss: 0.4375 - learning_rate: 2.5000e-04
Epoch 24/50
162/162 ━━━━━━━━━━━━━━━━━━━━ 75s 461ms/step - accuracy: 0.8835 - loss: 0.2262 - val_accuracy: 0.9213 - val_loss: 0.2324 - learning_rate: 2.5000e-04
Epoch 25/50
162/162 ━━━━━━━━━━━━━━━━━━━━ 79s 488ms/step - accuracy: 0.8858 - loss: 0.2195 - val_accuracy: 0.8781 - val_loss: 0.3100 - learning_rate: 2.5000e-04
Epoch 26/50
162/162 ━━━━━━━━━━━━━━━━━━━━ 75s 463ms/step - accuracy: 0.8738 - loss: 0.2078 - val_accuracy: 0.8904 - val_loss: 0.2352 - learning_rate: 1.2500e-04
Epoch 27/50
162/162 ━━━━━━━━━━━━━━━━━━━━ 64s 392ms/step - accuracy: 0.8904 - loss: 0.2081 - val_accuracy: 0.9043 - val_loss: 0.2284 - learning_rate: 1.2500e-04
Epoch 28/50
162/162 ━━━━━━━━━━━━━━━━━━━━ 74s 458ms/step - accuracy: 0.9035 - loss: 0.2012 - val_accuracy: 0.8951 - val_loss: 0.2259 - learning_rate: 1.2500e-04
Epoch 29/50
162/162 ━━━━━━━━━━━━━━━━━━━━ 76s 471ms/step - accuracy: 0.8966 - loss: 0.2027 - val_accuracy: 0.9043 - val_loss: 0.2305 - learning_rate: 1.2500e-04
Epoch 30/50
162/162 ━━━━━━━━━━━━━━━━━━━━ 76s 472ms/step - accuracy: 0.9097 - loss: 0.1935 - val_accuracy: 0.8503 - val_loss: 0.2749 - learning_rate: 1.2500e-04
Epoch 31/50
162/162 ━━━━━━━━━━━━━━━━━━━━ 72s 445ms/step - accuracy: 0.9008 - loss: 0.1930 - val_accuracy: 0.8966 - val_loss: 0.2635 - learning_rate: 1.2500e-04
Epoch 32/50
162/162 ━━━━━━━━━━━━━━━━━━━━ 59s 365ms/step - accuracy: 0.9059 - loss: 0.1946 - val_accuracy: 0.9043 - val_loss: 0.2434 - learning_rate: 1.2500e-04
Epoch 33/50
162/162 ━━━━━━━━━━━━━━━━━━━━ 79s 489ms/step - accuracy: 0.9151 - loss: 0.1833 - val_accuracy: 0.8642 - val_loss: 0.2642 - learning_rate: 6.2500e-05
Epoch 34/50
162/162 ━━━━━━━━━━━━━━━━━━━━ 85s 521ms/step - accuracy: 0.9178 - loss: 0.1837 - val_accuracy: 0.9012 - val_loss: 0.2309 - learning_rate: 6.2500e-05
Epoch 35/50
162/162 ━━━━━━━━━━━━━━━━━━━━ 79s 487ms/step - accuracy: 0.9263 - loss: 0.1741 - val_accuracy: 0.9012 - val_loss: 0.2463 - learning_rate: 6.2500e-05
Epoch 36/50
162/162 ━━━━━━━━━━━━━━━━━━━━ 68s 417ms/step - accuracy: 0.9132 - loss: 0.1795 - val_accuracy: 0.9120 - val_loss: 0.2309 - learning_rate: 6.2500e-05

================================
CNN TRAINING COMPLETED
================================
Best model: results\best_physionet_cnn.keras
Training history: results\training_history.csv
Accuracy graph: results\accuracy_plot.png
Loss graph: results\loss_plot.png
