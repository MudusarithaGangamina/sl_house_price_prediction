import axios from "axios";

const API = axios.create({
  baseURL: "http://127.0.0.1:8000",
  headers: {
    "Content-Type": "application/json",
  },
});

export interface ApiResponse {
  predicted_price_LKR: number;
  prediction_interval_LKR: {
    lower: number;
    upper: number;
  };
  confidence_percent: number;
  narrative_summary: string;
  human_explanation: string;
  suggestions: string[];
  shap_top_features: {
    feature: string;
    impact: number;
  }[];
}

export const predictHousePrice = async (data: any) => {
  const response = await API.post<ApiResponse>("/predict", data);
  return response.data;
};
