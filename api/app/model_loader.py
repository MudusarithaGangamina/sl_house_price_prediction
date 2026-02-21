import joblib
import pandas as pd
import numpy as np
import os
from .config import MODEL_PATH, DATA_PATH

# Load model
model = joblib.load(MODEL_PATH)

# Load validation data for residual std
X_val = pd.read_csv(os.path.join(DATA_PATH, "X_val.csv"))
y_val = pd.read_csv(os.path.join(DATA_PATH, "y_val.csv")).values.ravel()

# Compute residual std (log space)
val_preds = model.predict(X_val)
val_residuals = y_val - val_preds
residual_std = np.std(val_residuals)

# Load training columns
X_train = pd.read_csv(os.path.join(DATA_PATH, "X_train.csv"))
model_columns = X_train.columns.tolist()