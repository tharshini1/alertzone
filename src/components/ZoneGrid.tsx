import { motion } from "framer-motion";
import { MapPin } from "lucide-react";

interface Zone {
  name: string;
  riskLevel: "low" | "medium" | "high" | "critical";
  score: number;
  activeAlerts: number;
  category: string;
}

const zones: Zone[] = [
  { name: "Zone A-1", riskLevel: "low", score: 18, activeAlerts: 0, category: "Residential" },
  { name: "Zone A-3", riskLevel: "critical", score: 87, activeAlerts: 3, category: "Highway Corridor" },
  { name: "Zone B-1", riskLevel: "high", score: 72, activeAlerts: 2, category: "Industrial" },
  { name: "Zone B-3", riskLevel: "medium", score: 45, activeAlerts: 1, category: "Commercial" },
  { name: "Zone C-2", riskLevel: "medium", score: 51, activeAlerts: 1, category: "Transit Hub" },
  { name: "Zone D-4", riskLevel: "high", score: 78, activeAlerts: 2, category: "Power Grid" },
];

const riskStyles = {
  low: "border-success/30 text-success",
  medium: "border-warning/30 text-warning",
  high: "border-warning/50 text-warning",
  critical: "border-destructive/50 text-destructive",
};

const riskBarStyles = {
  low: "bg-success",
  medium: "bg-warning",
  high: "bg-warning",
  critical: "bg-destructive",
};

export const ZoneGrid = () => (
  <div className="rounded-lg border border-border bg-card p-5">
    <h3 className="mb-4 font-display text-sm font-semibold uppercase tracking-wider text-foreground">Monitored Zones</h3>
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {zones.map((zone, i) => (
        <motion.div
          key={zone.name}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: i * 0.06 }}
          className={`rounded-md border bg-secondary/50 p-4 ${riskStyles[zone.riskLevel]}`}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <MapPin size={14} />
              <span className="font-display text-sm font-semibold text-foreground">{zone.name}</span>
            </div>
            <span className="rounded-full border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider">
              {zone.riskLevel}
            </span>
          </div>
          <p className="mt-1 text-xs text-muted-foreground">{zone.category}</p>
          <div className="mt-3">
            <div className="flex items-center justify-between text-xs">
              <span className="text-muted-foreground">Risk Score</span>
              <span className="font-display font-bold text-foreground">{zone.score}/100</span>
            </div>
            <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-muted">
              <div className={`h-full rounded-full ${riskBarStyles[zone.riskLevel]}`} style={{ width: `${zone.score}%` }} />
            </div>
          </div>
          <p className="mt-2 text-xs text-muted-foreground">{zone.activeAlerts} active alert{zone.activeAlerts !== 1 ? "s" : ""}</p>
        </motion.div>
      ))}
    </div>
  </div>
);
