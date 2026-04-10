import { motion } from "framer-motion";

interface ConfidenceGaugeProps {
  score: number; // 0-100
  isFake: boolean;
}

const ConfidenceGauge = ({ score, isFake }: ConfidenceGaugeProps) => {
  const circumference = 2 * Math.PI * 60;
  const offset = circumference - (score / 100) * circumference;

  return (
    <div className="relative flex items-center justify-center">
      <svg width="160" height="160" className="-rotate-90">
        <circle
          cx="80" cy="80" r="60"
          className="stroke-secondary"
          strokeWidth="8"
          fill="none"
        />
        <motion.circle
          cx="80" cy="80" r="60"
          className={isFake ? "stroke-danger" : "stroke-success"}
          strokeWidth="8"
          fill="none"
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          style={{ filter: `drop-shadow(${isFake ? '0 0 8px hsl(0 72% 55% / 0.6)' : '0 0 8px hsl(160 100% 45% / 0.6)'})` }}
        />
      </svg>
      <div className="absolute flex flex-col items-center">
        <motion.span
          className={`font-display text-3xl font-bold ${isFake ? "text-danger" : "text-success"}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          {score}%
        </motion.span>
        <span className="text-xs text-muted-foreground">Confidence</span>
      </div>
    </div>
  );
};

export default ConfidenceGauge;
