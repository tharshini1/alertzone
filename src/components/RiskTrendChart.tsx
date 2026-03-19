import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const data = [
  { time: "00:00", traffic: 12, infra: 8, env: 5 },
  { time: "04:00", traffic: 8, infra: 6, env: 7 },
  { time: "08:00", traffic: 45, infra: 12, env: 9 },
  { time: "10:00", traffic: 62, infra: 18, env: 14 },
  { time: "12:00", traffic: 78, infra: 22, env: 11 },
  { time: "14:00", traffic: 65, infra: 15, env: 16 },
  { time: "16:00", traffic: 82, infra: 28, env: 13 },
  { time: "18:00", traffic: 90, infra: 20, env: 18 },
  { time: "20:00", traffic: 55, infra: 14, env: 10 },
  { time: "22:00", traffic: 30, infra: 9, env: 6 },
];

export const RiskTrendChart = () => (
  <div className="rounded-lg border border-border bg-card p-5">
    <div className="mb-4 flex items-center justify-between">
      <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-foreground">Risk Trends — 24h</h3>
      <div className="flex gap-4 text-xs">
        <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-primary" />Traffic</span>
        <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-warning" />Infrastructure</span>
        <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-success" />Environmental</span>
      </div>
    </div>
    <ResponsiveContainer width="100%" height={280}>
      <AreaChart data={data}>
        <defs>
          <linearGradient id="gTraffic" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="hsl(174, 72%, 50%)" stopOpacity={0.3} />
            <stop offset="95%" stopColor="hsl(174, 72%, 50%)" stopOpacity={0} />
          </linearGradient>
          <linearGradient id="gInfra" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="hsl(38, 92%, 55%)" stopOpacity={0.3} />
            <stop offset="95%" stopColor="hsl(38, 92%, 55%)" stopOpacity={0} />
          </linearGradient>
          <linearGradient id="gEnv" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="hsl(152, 60%, 45%)" stopOpacity={0.3} />
            <stop offset="95%" stopColor="hsl(152, 60%, 45%)" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 14%, 18%)" />
        <XAxis dataKey="time" stroke="hsl(215, 12%, 50%)" fontSize={11} tickLine={false} />
        <YAxis stroke="hsl(215, 12%, 50%)" fontSize={11} tickLine={false} />
        <Tooltip
          contentStyle={{ backgroundColor: "hsl(220, 18%, 10%)", border: "1px solid hsl(220, 14%, 18%)", borderRadius: 8, fontSize: 12 }}
          labelStyle={{ color: "hsl(210, 20%, 90%)" }}
        />
        <Area type="monotone" dataKey="traffic" stroke="hsl(174, 72%, 50%)" fill="url(#gTraffic)" strokeWidth={2} />
        <Area type="monotone" dataKey="infra" stroke="hsl(38, 92%, 55%)" fill="url(#gInfra)" strokeWidth={2} />
        <Area type="monotone" dataKey="env" stroke="hsl(152, 60%, 45%)" fill="url(#gEnv)" strokeWidth={2} />
      </AreaChart>
    </ResponsiveContainer>
  </div>
);
