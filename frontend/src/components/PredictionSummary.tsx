import { motion } from "framer-motion";
import { BadgeDollarSign, Target, TrendingUp } from "lucide-react";
import type { PredictionResult } from "../data/mockData";

const fmt = (n: number) =>
  "LKR " + n.toLocaleString("en-LK", { maximumFractionDigits: 0 });

const PredictionSummary = ({ result }: { result: PredictionResult }) => {
  const cards = [
    {
      icon: <BadgeDollarSign className="w-6 h-6" />,
      label: "Predicted Price",
      value: fmt(result.predictedPrice),
      accent: true,
    },
    {
      icon: <Target className="w-6 h-6" />,
      label: "Confidence",
      value: `${result.confidence}%`,
    },
    {
      icon: <TrendingUp className="w-6 h-6" />,
      label: "Prediction Range",
      value: `${fmt(result.rangeLow)} – ${fmt(result.rangeHigh)}`,
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="grid grid-cols-1 md:grid-cols-3 gap-5"
    >
      {cards.map((c, i) => (
        <motion.div
          key={c.label}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, delay: i * 0.1 }}
          className={`glass-card p-6 flex flex-col gap-3 ${
            c.accent ? "border-primary/40" : ""
          }`}
        >
          <div className="flex items-center gap-2 text-primary">{c.icon}</div>
          <p className="text-sm text-muted-foreground">{c.label}</p>
          <p
            className={`text-xl font-bold ${
              c.accent ? "gradient-text text-2xl" : "text-foreground"
            }`}
          >
            {c.value}
          </p>
        </motion.div>
      ))}
    </motion.div>
  );
};

export default PredictionSummary;
