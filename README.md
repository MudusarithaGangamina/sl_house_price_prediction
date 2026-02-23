# 🏠 Sri Lanka House Price Prediction System

A full-stack machine learning application that predicts house prices in Sri Lanka using XGBoost with SHAP-based explainability.

---

## 📌 Project Overview

This project develops a machine learning model to predict property prices in Sri Lanka based on location, land size, amenities, and structural characteristics.

The system includes:
- Advanced regression modeling using XGBoost
- SHAP-based explainability
- ReactJS frontend
- FastAPI backend
- Real-time price predictions with interpretation

---

## 🎯 Problem Statement

Accurate property price estimation is important for:
- Buyers evaluating fair market value
- Sellers setting competitive prices
- Real estate agents making pricing decisions
- Financial institutions assessing collateral value

This project builds a robust regression model to capture complex non-linear relationships in property valuation.

---

## 📊 Dataset

- Source: Kaggle (Synthetic Sri Lankan real estate dataset)
- Records: 20,004 (final cleaned dataset: 19,792)
- Target Variable: `price_lkr`
- Total Features After Encoding: 105

### Key Features
- district
- area
- perch (land size)
- bedrooms
- bathrooms
- kitchen_area_sqft
- parking_spots
- has_garden
- has_ac
- water_supply
- electricity
- floors
- property_age (engineered)

---

## ⚙️ Preprocessing

- Duplicate removal
- Missing value handling
- Outlier removal (top 1%)
- One-hot encoding
- Log transformation of target variable
- Feature engineering (property_age)

---

## 🤖 Machine Learning Model

### Selected Algorithm: XGBoost Regressor

Why XGBoost?
- Captures non-linear relationships
- Robust to outliers
- Strong performance on structured/tabular data
- Built-in feature importance

### Baseline Model
- Linear Regression

---

## 📈 Model Performance (Test Set)

| Model | RMSE | MAE | R² | MAPE |
|-------|------|------|------|------|
| Linear Regression | 0.2275 | 0.1794 | 0.9086 | 1.117% |
| **XGBoost** | **0.1352** | **0.1081** | **0.9677** | **0.669%** |

### Real-Scale Error (LKR)
- RMSE: 2,294,952 LKR
- MAE: 1,553,541 LKR

---

## 🔍 Explainability

Explainability techniques used:
- Feature Importance
- SHAP (SHapley Additive exPlanations)

Key Findings:
- Land size (perch) is the strongest predictor
- Location significantly affects pricing
- Amenities increase valuation
- Newer properties command higher prices

---

## 🖥️ System Architecture

User → ReactJS Frontend → FastAPI Backend → ML Model → Prediction + SHAP Explanation

---

## 🚀 Technology Stack

- Python
- XGBoost
- Scikit-learn
- SHAP
- FastAPI
- ReactJS

---

## ⚠️ Limitations

- Synthetic dataset
- No temporal trend modeling
- Luxury outliers removed
- Possible location bias

---

## 📌 Future Improvements

- Time-series market modeling
- Deployment to cloud platform
- Improved uncertainty estimation
- Geographic fairness validation

---

## 👤 Author

Mudusaritha Kumaranyake  
Undergraduate - Faculty of Information Technology
University of Moratuwa
