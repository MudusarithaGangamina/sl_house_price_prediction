import shap
from .model_loader import model
from .predictor import preprocess_input

explainer = shap.TreeExplainer(model)

def explain(input_dict):

    processed = preprocess_input(input_dict)
    shap_values = explainer.shap_values(processed)[0]

    contributions = []

    for feature, value in zip(processed.columns, shap_values):
        contributions.append({
            "feature": feature,
            "impact": float(value)
        })

    contributions.sort(key=lambda x: abs(x["impact"]), reverse=True)

    return contributions[:10]