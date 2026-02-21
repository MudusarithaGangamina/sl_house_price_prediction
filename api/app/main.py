from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .schemas import HouseInput
from .predictor import predict_price, prediction_interval, compute_confidence
from .shap_explainer import explain
from .explanations import (
    generate_human_explanation,
    narrative_explanation,
    suggestion_engine
)

app = FastAPI(title="House Price Prediction API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], 
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def root():
    return {"message": "House Price Prediction API Running"}

@app.post("/predict")
def predict(data: HouseInput):

    input_dict = data.dict()

    log_pred, price = predict_price(input_dict)
    lower, upper = prediction_interval(log_pred)
    confidence = compute_confidence(log_pred)
    shap_values = explain(input_dict)

    narrative = narrative_explanation(
        input_dict,
        price,
        confidence,
        lower,
        upper
    )

    human_explanation = generate_human_explanation(input_dict)
    suggestions = suggestion_engine(input_dict)

    return {
        "predicted_price_LKR": price,
        "prediction_interval_LKR": {
            "lower": lower,
            "upper": upper
        },
        "confidence_percent": confidence,
        "narrative_summary": narrative,
        "human_explanation": human_explanation,
        "suggestions": suggestions,
        "shap_top_features": shap_values
    }