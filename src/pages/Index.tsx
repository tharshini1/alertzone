import { useState } from "react";
import { Shield } from "lucide-react";
import { DashboardSidebar } from "@/components/DashboardSidebar";
import { RiskSummaryCards } from "@/components/RiskSummaryCards";
import { AreaRiskTable, type AreaRisk } from "@/components/AreaRiskTable";
import { RiskBarChart } from "@/components/RiskBarChart";
import { AlertsBox } from "@/components/AlertsBox";

const defaultData: AreaRisk[] = [
  { area: "Anna Nagar", riskLevel: "High", riskScore: 82, status: "Unsafe", incidents: 14 },
  { area: "T Nagar", riskLevel: "Medium", riskScore: 56, status: "Moderate", incidents: 7 },
  { area: "Velachery", riskLevel: "Low", riskScore: 23, status: "Safe", incidents: 2 },
  { area: "Adyar", riskLevel: "Low", riskScore: 18, status: "Safe", incidents: 1 },
  { area: "Tambaram", riskLevel: "High", riskScore: 78, status: "Unsafe", incidents: 11 },
  { area: "Guindy", riskLevel: "Medium", riskScore: 49, status: "Moderate", incidents: 5 },
  { area: "Mylapore", riskLevel: "Low", riskScore: 15, status: "Safe", incidents: 0 },
  { area: "Chromepet", riskLevel: "Medium", riskScore: 52, status: "Moderate", incidents: 6 },
  { area: "Porur", riskLevel: "High", riskScore: 74, status: "Unsafe", incidents: 9 },
];

const Index = () => {
  const [selectedArea, setSelectedArea] = useState("All Areas");
  const [timeFilter, setTimeFilter] = useState<"all" | "day" | "night">("all");
  const [data] = useState<AreaRisk[]>(defaultData);

  const filtered = selectedArea === "All Areas" ? data : data.filter((d) => d.area === selectedArea);
  const high = filtered.filter((d) => d.riskLevel === "High").length;
  const medium = filtered.filter((d) => d.riskLevel === "Medium").length;
  const low = filtered.filter((d) => d.riskLevel === "Low").length;

  const handleUpload = (file: File) => {
    console.log("Uploaded:", file.name);
    // CSV parsing would go here
  };

  return (
    <div className="flex min-h-screen flex-col bg-background grid-pattern">
      {/* Header */}
      <header className="flex items-center justify-between border-b border-border px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-md bg-primary/10 glow-primary">
            <Shield size={20} className="text-primary" />
          </div>
          <div>
            <h1 className="font-display text-lg font-bold tracking-tight text-foreground">AlertZone Dashboard</h1>
            <p className="text-xs text-muted-foreground">Smart Risk Detection System</p>
          </div>
        </div>
        <span className="hidden items-center gap-2 rounded-md border border-border bg-secondary px-3 py-1.5 text-xs text-muted-foreground sm:flex">
          <span className="h-2 w-2 rounded-full bg-success animate-pulse" />
          System Operational
        </span>
      </header>

      {/* Body */}
      <div className="flex flex-1 overflow-hidden">
        <DashboardSidebar
          selectedArea={selectedArea}
          onAreaChange={setSelectedArea}
          timeFilter={timeFilter}
          onTimeFilterChange={setTimeFilter}
          onUpload={handleUpload}
        />

        <main className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Risk Summary Cards */}
          <RiskSummaryCards high={high} medium={medium} low={low} />

          {/* Table */}
          <AreaRiskTable data={filtered} />

          {/* Chart */}
          <RiskBarChart data={filtered} />

          {/* Alerts */}
          <AlertsBox data={filtered} timeFilter={timeFilter} />
        </main>
      </div>
    </div>
  );
};

export default Index;
