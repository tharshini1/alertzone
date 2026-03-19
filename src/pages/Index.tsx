import { Activity, AlertTriangle, MapPin, TrendingUp } from "lucide-react";
import { DashboardHeader } from "@/components/DashboardHeader";
import { MetricCard } from "@/components/MetricCard";
import { AlertFeed } from "@/components/AlertFeed";
import { RiskTrendChart } from "@/components/RiskTrendChart";
import { ZoneGrid } from "@/components/ZoneGrid";

const Index = () => (
  <div className="min-h-screen bg-background grid-pattern">
    <DashboardHeader />
    <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <MetricCard icon={AlertTriangle} title="Active Alerts" value={5} subtitle="2 critical" variant="danger" />
        <MetricCard icon={MapPin} title="Zones Monitored" value={24} subtitle="6 flagged" variant="default" />
        <MetricCard icon={TrendingUp} title="Risk Index" value="67.3" subtitle="+12.4% from yesterday" variant="warning" />
        <MetricCard icon={Activity} title="System Uptime" value="99.8%" subtitle="Last 30 days" variant="success" />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <RiskTrendChart />
        </div>
        <AlertFeed />
      </div>

      <div className="mt-6">
        <ZoneGrid />
      </div>
    </main>
  </div>
);

export default Index;
