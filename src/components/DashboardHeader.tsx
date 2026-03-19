import { motion } from "framer-motion";
import { Shield, Bell } from "lucide-react";

export const DashboardHeader = () => (
  <motion.header
    initial={{ opacity: 0, y: -10 }}
    animate={{ opacity: 1, y: 0 }}
    className="flex items-center justify-between border-b border-border px-6 py-4"
  >
    <div className="flex items-center gap-3">
      <div className="flex h-9 w-9 items-center justify-center rounded-md bg-primary/10 glow-primary">
        <Shield size={20} className="text-primary" />
      </div>
      <div>
        <h1 className="font-display text-lg font-bold tracking-tight text-foreground">AlertZone</h1>
        <p className="text-xs text-muted-foreground">Intelligent Risk Analytics</p>
      </div>
    </div>
    <div className="flex items-center gap-4">
      <span className="hidden items-center gap-2 rounded-md border border-border bg-secondary px-3 py-1.5 text-xs text-muted-foreground sm:flex">
        <span className="h-2 w-2 rounded-full bg-success animate-pulse-glow" />
        System Operational
      </span>
      <button className="relative rounded-md border border-border bg-secondary p-2 text-muted-foreground transition-colors hover:text-foreground">
        <Bell size={16} />
        <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-destructive text-[10px] font-bold text-destructive-foreground">5</span>
      </button>
    </div>
  </motion.header>
);
