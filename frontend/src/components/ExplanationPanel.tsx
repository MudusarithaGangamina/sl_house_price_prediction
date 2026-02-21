import { motion } from "framer-motion";
import { Brain, Lightbulb, Sparkles } from "lucide-react";

interface Props {
  narrative: string;
  explanation: string;
  suggestions: string[];
}

const ExplanationPanel = ({ narrative, explanation, suggestions }: Props) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="glass-card p-6 md:p-8 space-y-6"
    >
      <h2 className="section-title">
        <Brain className="w-6 h-6 text-primary" />
        AI Valuation Analysis
      </h2>

      {/* Narrative Section */}
      <div className="space-y-4 text-sm leading-relaxed">
        <div className="text-lg font-semibold text-primary">
          <p>
            {narrative.split("\n")[2]}{" "}
            <span className="text-white">{narrative.split("\n")[3]}</span>
          </p>
        </div>

        <p className="text-muted-foreground whitespace-pre-line">{narrative}</p>
      </div>

      {/* Explanation Section */}
      <div className="border-t border-border pt-5 space-y-3">
        <h3 className="font-semibold text-base">Model Drivers</h3>

        {explanation.split("\n").map((line, i) => {
          if (!line.startsWith("-")) return null;

          const isPositive = line.includes("increased");
          const isNegative = line.includes("decreased");

          return (
            <div
              key={i}
              className={`text-sm px-3 py-2 rounded-md ${
                isPositive
                  ? "bg-emerald-500/10 text-emerald-400"
                  : isNegative
                    ? "bg-red-500/10 text-red-400"
                    : "text-muted-foreground"
              }`}
            >
              {line.replace("-", "").trim()}
            </div>
          );
        })}
      </div>

      {/* Suggestions */}
      {suggestions.length > 0 && (
        <div className="border-t border-border pt-5">
          <h3 className="flex items-center gap-2 text-lg font-semibold mb-3">
            <Lightbulb className="w-5 h-5 text-gold" />
            Suggested Improvements
          </h3>

          <ul className="space-y-2">
            {suggestions.map((s, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 + i * 0.08 }}
                className="flex items-start gap-2 text-sm text-muted-foreground"
              >
                <Sparkles className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                {s}
              </motion.li>
            ))}
          </ul>
        </div>
      )}
    </motion.div>
  );
};

export default ExplanationPanel;
