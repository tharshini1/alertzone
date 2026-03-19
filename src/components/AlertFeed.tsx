import { motion } from "framer-motion";
import { AlertTriangle, AlertCircle, Info, Clock } from "lucide-react";

interface Alert {
  id: number;
  severity: "critical" | "warning" | "info";
  message: string;
  zone: string;
  time: string;
}

const alerts: Alert[] = [
  { id: 1, severity: "critical", message: "Traffic congestion exceeding threshold on Highway 7", zone: "Zone A-3", time: "2 min ago" },
  { id: 2, severity: "warning", message: "Water pressure anomaly detected in district pipeline", zone: "Zone B-1", time: "8 min ago" },
  { id: 3, severity: "warning", message: "Public transit delay predicted — Route 42 corridor", zone: "Zone C-2", time: "15 min ago" },
  { id: 4, severity: "info", message: "Air quality index trending above seasonal average", zone: "Zone A-1", time: "22 min ago" },
  { id: 5, severity: "critical", message: "Power grid load approaching capacity in sector 9", zone: "Zone D-4", time: "31 min ago" },
  { id: 6, severity: "info", message: "Scheduled maintenance window for bridge sensors", zone: "Zone B-3", time: "45 min ago" },
];

const severityConfig = {
  critical: { icon: AlertCircle, classes: "border-destructive/40 bg-destructive/5 text-destructive" },
  warning: { icon: AlertTriangle, classes: "border-warning/40 bg-warning/5 text-warning" },
  info: { icon: Info, classes: "border-primary/40 bg-primary/5 text-primary" },
};

export const AlertFeed = () => (
  <div className="rounded-lg border border-border bg-card p-5">
    <div className="mb-4 flex items-center justify-between">
      <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-foreground">Live Alerts</h3>
      <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
        <span className="h-2 w-2 animate-pulse-glow rounded-full bg-destructive" />
        Live
      </span>
    </div>
    <div className="space-y-2.5 max-h-[420px] overflow-y-auto pr-1">
      {alerts.map((alert, i) => {
        const { icon: Icon, classes } = severityConfig[alert.severity];
        return (
          <motion.div
            key={alert.id}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.08 }}
            className={`flex items-start gap-3 rounded-md border p-3 ${classes}`}
          >
            <Icon size={16} className="mt-0.5 shrink-0" />
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium text-foreground">{alert.message}</p>
              <div className="mt-1 flex items-center gap-3 text-xs text-muted-foreground">
                <span>{alert.zone}</span>
                <span className="flex items-center gap-1"><Clock size={10} />{alert.time}</span>
              </div>
            </div>
          </motion.div>
        );
      })}
    </div>
  </div>
);
