import pandas as pd
import numpy as np
from .model_loader import model, model_columns, residual_std
from .config import CURRENT_YEAR

def preprocess_input(input_dict):

    df = pd.DataFrame([input_dict])

    df["property_age"] = CURRENT_YEAR - df["year_built"]
    df["price_per_perch"] = 0
    df["price_per_sqft"] = 0

    for col in model_columns:
        if col.startswith("district_"):
            name = col.replace("district_", "")
            df[col] = 1 if input_dict["district"] == name else 0

        if col.startswith("area_"):
            name = col.replace("area_", "")
            df[col] = 1 if input_dict["area"] == name else 0

    for col in model_columns:
        if col not in df.columns:
            df[col] = 0

    df = df[model_columns]
    return df


def predict_price(input_dict):

    processed = preprocess_input(input_dict)
    log_pred = model.predict(processed)[0]
    price = float(np.expm1(log_pred))

    return log_pred, price


def prediction_interval(log_pred):

    lower_log = log_pred - 1.96 * residual_std
    upper_log = log_pred + 1.96 * residual_std

    lower = float(np.expm1(lower_log))
    upper = float(np.expm1(upper_log))

    return lower, upper


def compute_confidence(log_pred):

    relative_uncertainty = residual_std / abs(log_pred)
    confidence = max(0, 100 - (relative_uncertainty * 100))
    return round(min(confidence, 100), 2)