import { motion } from "framer-motion";

interface Feature {
  name: string;
  value: number;
  maxValue: number;
  risk: "low" | "medium" | "high";
}

interface FeatureBreakdownProps {
  features: Feature[];
}

const riskColors = {
  low: "bg-success",
  medium: "bg-warning",
  high: "bg-danger",
};

const FeatureBreakdown = ({ features }: FeatureBreakdownProps) => {
  return (
    <div className="space-y-3">
      {features.map((f, i) => (
        <motion.div
          key={f.name}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: i * 0.1 }}
          className="space-y-1"
        >
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">{f.name}</span>
            <span className="font-display text-foreground">
              {f.value}/{f.maxValue}
            </span>
          </div>
          <div className="h-2 rounded-full bg-secondary overflow-hidden">
            <motion.div
              className={`h-full rounded-full ${riskColors[f.risk]}`}
              initial={{ width: 0 }}
              animate={{ width: `${(f.value / f.maxValue) * 100}%` }}
              transition={{ duration: 0.8, delay: i * 0.1 }}
            />
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default FeatureBreakdown;
