import { useState } from "react";
import PropertyForm from "../components/PropertyForm";
import PredictionSummary from "../components/PredictionSummary";
import ShapChart from "../components/ShapChart";
import ExplanationPanel from "../components/ExplanationPanel";
import HeroSection from "../components/HeroSection";
import { predictHousePrice, type ApiResponse } from "../services/api";
import { type PropertyFormData } from "../data/mockData";
import { useToast } from "../hooks/use-toast";

const Index = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<ApiResponse | null>(null);
  const { toast } = useToast();

  const handlePredict = async (data: PropertyFormData) => {
    try {
      setIsLoading(true);
      setResult(null);

      const payload = {
        ...data,
        has_garden: data.has_garden ? 1 : 0,
        has_ac: data.has_ac ? 1 : 0,

        water_supply_Pipe_borne: data.water_supply === "Pipe-borne" ? 1 : 0,

        water_supply_Well: data.water_supply === "Well Water" ? 1 : 0,

        electricity_Three_phase: data.electricity === "Three Phase" ? 1 : 0,
      };

      const apiResult = await predictHousePrice(payload);
      setResult(apiResult);
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Prediction Failed",
        description: "Unable to connect to backend API.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="gradient-bg min-h-screen">
      <HeroSection />

      <main className="max-w-6xl mx-auto px-4 py-10 space-y-10">
        <PropertyForm onPredict={handlePredict} isLoading={isLoading} />

        {result && (
          <>
            <PredictionSummary
              result={{
                predictedPrice: result.predicted_price_LKR,
                confidence: result.confidence_percent,
                rangeLow: result.prediction_interval_LKR.lower,
                rangeHigh: result.prediction_interval_LKR.upper,
              }}
            />

            <ShapChart data={result.shap_top_features} />

            <ExplanationPanel
              narrative={result.narrative_summary}
              explanation={result.human_explanation}
              suggestions={result.suggestions}
            />
          </>
        )}
      </main>

      <footer className="text-center py-8 text-xs text-muted-foreground">
        © 2026 Sri Lanka House Price Prediction System.
      </footer>
    </div>
  );
};

export default Index;
