import { motion } from "framer-motion";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
  Legend,
} from "recharts";
import { BarChart3 } from "lucide-react";

export interface ShapApiFeature {
  feature: string;
  impact: number;
}

const ShapChart = ({ data }: { data: ShapApiFeature[] }) => {
  const sorted = [...data].sort(
    (a, b) => Math.abs(b.impact) - Math.abs(a.impact),
  );

  const EMERALD = "hsl(160, 84%, 39%)";
  const RED = "hsl(0, 72%, 51%)";

  const CustomTooltip = ({ active, payload }: any) => {
    if (!active || !payload?.length) return null;
    const d = payload[0].payload as ShapApiFeature;

    return (
      <div className="glass-card p-3 text-sm space-y-1">
        <p className="font-semibold text-foreground">
          {d.feature.replace(/_/g, " ")}
        </p>
        <p className="text-muted-foreground">
          Impact:{" "}
          <span className={d.impact >= 0 ? "text-primary" : "text-destructive"}>
            {d.impact > 0 ? "+" : ""}
            {d.impact.toFixed(4)}
          </span>
        </p>
      </div>
    );
  };

  const renderLegend = () => (
    <div className="flex justify-center gap-6 text-xs text-muted-foreground mt-2">
      <span className="flex items-center gap-1.5">
        <span
          className="inline-block w-3 h-3 rounded-sm"
          style={{ background: EMERALD }}
        />
        Increases price
      </span>
      <span className="flex items-center gap-1.5">
        <span
          className="inline-block w-3 h-3 rounded-sm"
          style={{ background: RED }}
        />
        Decreases price
      </span>
    </div>
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.1 }}
      className="glass-card p-6 md:p-8"
    >
      <h2 className="section-title mb-6">
        <BarChart3 className="w-6 h-6 text-primary" />
        Feature Impact (SHAP)
      </h2>

      <ResponsiveContainer width="100%" height={320}>
        <BarChart data={sorted} layout="vertical" margin={{ left: 110 }}>
          <XAxis
            type="number"
            tick={{ fill: "hsl(215,16%,57%)", fontSize: 12 }}
          />
          <YAxis
            dataKey="feature"
            type="category"
            tickFormatter={(v) => v.replace(/_/g, " ")}
            tick={{ fill: "hsl(210,40%,96%)", fontSize: 12 }}
            width={100}
          />
          <Tooltip content={<CustomTooltip />} cursor={false} />
          <Legend content={renderLegend} />
          <Bar dataKey="impact" radius={[0, 6, 6, 0]} barSize={22}>
            {sorted.map((entry) => (
              <Cell
                key={entry.feature}
                fill={entry.impact >= 0 ? EMERALD : RED}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </motion.div>
  );
};

export default ShapChart;
