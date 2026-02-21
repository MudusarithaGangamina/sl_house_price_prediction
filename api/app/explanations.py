import pandas as pd
import numpy as np
from .predictor import preprocess_input
from .model_loader import model, model_columns
from .shap_explainer import explainer
from .config import CURRENT_YEAR

def format_lkr(value: float) -> str:
    return f"LKR {int(round(value)):,}"

def generate_human_explanation(input_dict):

    processed = preprocess_input(input_dict)
    shap_values = explainer.shap_values(processed)[0]

    contributions = pd.DataFrame({
        "feature": model_columns,
        "impact": shap_values,
        "value": processed.iloc[0].values
    })

    filtered = contributions[
        (contributions["value"] != 0) |
        (~contributions["feature"].str.contains("district_")) &
        (~contributions["feature"].str.contains("area_"))
    ]

    filtered = filtered.sort_values(
        by="impact",
        key=abs,
        ascending=False
    ).head(5)

    explanation = "Main driving factors influencing valuation:\n\n"

    feature_map = {
        "perch": "Land size",
        "bedrooms": "Bedrooms",
        "bathrooms": "Bathrooms",
        "kitchen_area_sqft": "Kitchen area",
        "parking_spots": "Parking capacity",
        "has_ac": "Air conditioning",
        "has_garden": "Garden availability",
        "floors": "Number of floors",
        "year_built": "Year built",
        "property_age": "Property age",
    }

    for _, row in filtered.iterrows():

        raw_feature = row["feature"]
        direction = "increased" if row["impact"] > 0 else "decreased"

        if raw_feature.startswith("district_"):
            district_name = raw_feature.replace("district_", "")
            clean_feature = f"Location in {district_name}"

        elif raw_feature.startswith("area_"):
            area_name = raw_feature.replace("area_", "")
            clean_feature = f"Area: {area_name}"

        else:
            clean_feature = feature_map.get(
                raw_feature,
                raw_feature.replace("_", " ").capitalize()
            )

        explanation += f"- {clean_feature} {direction} the estimated value.\n"

    return explanation.strip()


def narrative_explanation(input_dict, price_pred, confidence, lower, upper):

    age = CURRENT_YEAR - input_dict["year_built"]

    narrative = f"""
    Property Valuation Summary

    The estimated market value of this property is approximately
    {format_lkr(price_pred)}.

    Based on historical pricing patterns observed in the dataset,
    the expected price range falls between:

    {format_lkr(lower)} and {format_lkr(upper)}.

    Key characteristics:
    - Land size: {int(input_dict['perch']) if float(input_dict['perch']).is_integer() else input_dict['perch']} perch
    - Bedrooms: {input_dict['bedrooms']}
    - Bathrooms: {input_dict['bathrooms']}
    - Location: {input_dict['area']}, {input_dict['district']}
    - Property age: {age} years

    Model confidence: {confidence}%.
    """

    return narrative.strip()


def suggestion_engine(input_dict):

    suggestions = []

    if input_dict["has_ac"] == 0:
        suggestions.append("Adding air conditioning may increase market appeal.")

    if input_dict["parking_spots"] < 2:
        suggestions.append("Additional parking space may improve property value.")

    if input_dict["floors"] == 1:
        suggestions.append("A second floor could potentially increase property value depending on zoning rules.")

    if input_dict["year_built"] < 2010:
        suggestions.append("Modern renovations may positively impact valuation.")

    if not suggestions:
        suggestions.append("The property already aligns well with high-value patterns in the dataset.")

    return suggestions