import { motion } from "framer-motion";
import { AlertCircle, AlertTriangle, CheckCircle } from "lucide-react";

interface RiskSummaryProps {
  high: number;
  medium: number;
  low: number;
}

export const RiskSummaryCards = ({ high, medium, low }: RiskSummaryProps) => {
  const cards = [
    { label: "High Risk", value: high, icon: AlertCircle, color: "border-destructive/40 glow-danger", iconColor: "text-destructive", bg: "bg-destructive/10" },
    { label: "Medium Risk", value: medium, icon: AlertTriangle, color: "border-warning/40 glow-warning", iconColor: "text-warning", bg: "bg-warning/10" },
    { label: "Low Risk", value: low, icon: CheckCircle, color: "border-success/40 glow-success", iconColor: "text-success", bg: "bg-success/10" },
  ];

  return (
    <div className="grid grid-cols-3 gap-4">
      {cards.map((card, i) => (
        <motion.div
          key={card.label}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.1 }}
          className={`rounded-lg border bg-card p-5 ${card.color}`}
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">{card.label}</p>
              <p className="mt-2 font-display text-4xl font-bold text-foreground">{card.value}</p>
            </div>
            <div className={`rounded-md p-3 ${card.bg}`}>
              <card.icon size={24} className={card.iconColor} />
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
};
