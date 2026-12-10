# Technology Stack

  -----------------------------------------------------------------------
  Category                Technology              Purpose
  ----------------------- ----------------------- -----------------------
  **Programming           Python 3.13.6           Main language for audio
  Language**                                      processing, model
                                                  development, and
                                                  prediction

  **Deep Learning         TensorFlow / Keras      Building and training
  Framework**                                     the CNN model

  **AI / ML Model**       2D Convolutional Neural Classifying heart-sound
                          Network (CNN)           categories

  **Audio Processing**    Librosa                 Loading audio and
                                                  generating Mel
                                                  spectrograms

  **Signal Processing**   SciPy                   Audio filtering and
                                                  signal-processing
                                                  operations, if required

  **Numerical Computing** NumPy                   Processing spectrogram
                                                  arrays and numerical
                                                  data

  **Data Handling**       Pandas                  Loading dataset
                                                  metadata and managing
                                                  labels

  **Machine Learning      Scikit-learn            Label encoding and
  Utilities**                                     model evaluation

  **Data Visualization**  Matplotlib              Visualizing
                                                  spectrograms and
                                                  evaluation results

  **Dataset**             HLS-CMDS Heart and Lung Source of heart-sound
                          Sounds Dataset,         recordings
                          PhysioNet/CinC 2016     

  **Input Data Format**   WAV audio               Heart-sound recordings

  **Feature               Mel spectrograms        Representing audio as
  Representation**                                time-frequency features

  **Development           Visual Studio Code      Writing and running
  Environment**                                   Python code

  **Python Environment**  Python virtual          Managing project
                          environment (`venv`)    dependencies

  **User Interface**      Your existing UI design Providing an interface
                                                  for users to submit
                                                  recordings and view
                                                  predictions;
                                                  implementation
                                                  technology to be
                                                  confirmed

  **Data Storage**        NumPy (`.npy`) and CSV  Storing processed
                          (`.csv`) files          spectrograms and labels
  -----------------------------------------------------------------------
