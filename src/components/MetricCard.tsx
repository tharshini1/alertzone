import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";

interface MetricCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: LucideIcon;
  variant?: "default" | "warning" | "danger" | "success";
}

const variantStyles = {
  default: "border-primary/30 glow-primary",
  warning: "border-warning/30 glow-warning",
  danger: "border-destructive/30 glow-danger",
  success: "border-success/30 glow-success",
};

const iconStyles = {
  default: "text-primary",
  warning: "text-warning",
  danger: "text-destructive",
  success: "text-success",
};

export const MetricCard = ({ title, value, subtitle, icon: Icon, variant = "default" }: MetricCardProps) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className={`rounded-lg border bg-card p-5 ${variantStyles[variant]}`}
  >
    <div className="flex items-start justify-between">
      <div>
        <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">{title}</p>
        <p className="mt-2 font-display text-3xl font-bold text-foreground">{value}</p>
        {subtitle && <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>}
      </div>
      <div className={`rounded-md bg-secondary p-2.5 ${iconStyles[variant]}`}>
        <Icon size={20} />
      </div>
    </div>
  </motion.div>
);
