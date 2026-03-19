import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from "recharts";
import { motion } from "framer-motion";
import type { AreaRisk } from "@/components/AreaRiskTable";

interface Props {
  data: AreaRisk[];
}

const riskColor = {
  High: "hsl(0, 72%, 55%)",
  Medium: "hsl(38, 92%, 55%)",
  Low: "hsl(152, 60%, 45%)",
};

export const RiskBarChart = ({ data }: Props) => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    className="rounded-lg border border-border bg-card p-5"
  >
    <div className="mb-4 flex items-center justify-between">
      <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-foreground">
        Risk Score by Area
      </h3>
      <div className="flex gap-3 text-xs text-muted-foreground">
        <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-destructive" />High</span>
        <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-warning" />Medium</span>
        <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-success" />Low</span>
      </div>
    </div>
    <ResponsiveContainer width="100%" height={280}>
      <BarChart data={data} margin={{ top: 5, right: 10, left: -10, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 14%, 18%)" />
        <XAxis dataKey="area" stroke="hsl(215, 12%, 50%)" fontSize={11} tickLine={false} />
        <YAxis stroke="hsl(215, 12%, 50%)" fontSize={11} tickLine={false} domain={[0, 100]} />
        <Tooltip
          contentStyle={{
            backgroundColor: "hsl(220, 18%, 10%)",
            border: "1px solid hsl(220, 14%, 18%)",
            borderRadius: 8,
            fontSize: 12,
          }}
          labelStyle={{ color: "hsl(210, 20%, 90%)" }}
        />
        <Bar dataKey="riskScore" radius={[4, 4, 0, 0]} name="Risk Score">
          {data.map((entry) => (
            <Cell key={entry.area} fill={riskColor[entry.riskLevel]} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  </motion.div>
);
