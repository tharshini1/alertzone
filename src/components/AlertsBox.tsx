import { motion } from "framer-motion";
import { AlertTriangle, AlertCircle, Shield, Clock } from "lucide-react";
import type { AreaRisk } from "@/components/AreaRiskTable";

interface Props {
  data: AreaRisk[];
  timeFilter: "all" | "day" | "night";
}

export const AlertsBox = ({ data, timeFilter }: Props) => {
  const alerts = data
    .filter((d) => d.riskLevel === "High" || d.riskLevel === "Medium")
    .map((d) => {
      const timeLabel = timeFilter === "night" ? "at night" : timeFilter === "day" ? "during daytime" : "";
      if (d.riskLevel === "High") {
        return { severity: "critical" as const, message: `High risk detected in ${d.area} ${timeLabel}`.trim(), area: d.area };
      }
      return { severity: "warning" as const, message: `Moderate risk zone: ${d.area} ${timeLabel}`.trim(), area: d.area };
    });

  const severityConfig = {
    critical: { icon: AlertCircle, classes: "border-destructive/40 bg-destructive/5 text-destructive" },
    warning: { icon: AlertTriangle, classes: "border-warning/40 bg-warning/5 text-warning" },
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="rounded-lg border border-border bg-card p-5"
    >
      <div className="mb-4 flex items-center justify-between">
        <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-foreground flex items-center gap-2">
          <Shield size={16} className="text-destructive" /> Alerts
        </h3>
        <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <span className="h-2 w-2 animate-pulse rounded-full bg-destructive" />
          {alerts.length} active
        </span>
      </div>
      {alerts.length === 0 ? (
        <p className="text-sm text-muted-foreground">No alerts — all zones are safe.</p>
      ) : (
        <div className="space-y-2">
          {alerts.map((alert, i) => {
            const { icon: Icon, classes } = severityConfig[alert.severity];
            return (
              <motion.div
                key={alert.area}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.08 }}
                className={`flex items-start gap-3 rounded-md border p-3 ${classes}`}
              >
                <Icon size={16} className="mt-0.5 shrink-0" />
                <p className="text-sm font-medium text-foreground">{alert.message}</p>
              </motion.div>
            );
          })}
        </div>
      )}
    </motion.div>
  );
};
