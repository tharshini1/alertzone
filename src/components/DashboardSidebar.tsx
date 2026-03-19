import { useState } from "react";
import { Upload, MapPin, Sun, Moon, Filter } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const areas = [
  "All Areas",
  "Anna Nagar",
  "T Nagar",
  "Velachery",
  "Adyar",
  "Tambaram",
  "Guindy",
  "Mylapore",
  "Chromepet",
];

interface SidebarProps {
  selectedArea: string;
  onAreaChange: (area: string) => void;
  timeFilter: "all" | "day" | "night";
  onTimeFilterChange: (filter: "all" | "day" | "night") => void;
  onUpload: (file: File) => void;
}

export const DashboardSidebar = ({ selectedArea, onAreaChange, timeFilter, onTimeFilterChange, onUpload }: SidebarProps) => {
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) onUpload(file);
  };

  return (
    <aside className="flex w-64 shrink-0 flex-col gap-6 border-r border-border bg-card p-5">
      <div>
        <h3 className="mb-3 flex items-center gap-2 font-display text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          <Upload size={14} /> Upload Data
        </h3>
        <label className="flex cursor-pointer flex-col items-center gap-2 rounded-lg border-2 border-dashed border-border bg-secondary/50 p-6 transition-colors hover:border-primary/50 hover:bg-secondary">
          <Upload size={24} className="text-muted-foreground" />
          <span className="text-xs text-muted-foreground">Click to upload CSV</span>
          <input type="file" accept=".csv" className="hidden" onChange={handleFileChange} />
        </label>
      </div>

      <div>
        <h3 className="mb-3 flex items-center gap-2 font-display text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          <MapPin size={14} /> Select Area
        </h3>
        <Select value={selectedArea} onValueChange={onAreaChange}>
          <SelectTrigger className="bg-secondary/50">
            <SelectValue placeholder="Choose area" />
          </SelectTrigger>
          <SelectContent>
            {areas.map((area) => (
              <SelectItem key={area} value={area}>{area}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div>
        <h3 className="mb-3 flex items-center gap-2 font-display text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          <Filter size={14} /> Time Filter
        </h3>
        <div className="flex flex-col gap-2">
          {(["all", "day", "night"] as const).map((f) => (
            <Button
              key={f}
              variant={timeFilter === f ? "default" : "secondary"}
              size="sm"
              className="justify-start gap-2"
              onClick={() => onTimeFilterChange(f)}
            >
              {f === "day" && <Sun size={14} />}
              {f === "night" && <Moon size={14} />}
              {f === "all" && <Filter size={14} />}
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </Button>
          ))}
        </div>
      </div>

      {/* Visual Risk Map */}
      <div>
        <h3 className="mb-3 font-display text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Risk Map
        </h3>
        <div className="grid grid-cols-3 gap-1.5">
          {[
            { name: "A.Ngr", risk: "high" },
            { name: "T.Ngr", risk: "medium" },
            { name: "Velch", risk: "low" },
            { name: "Adyr", risk: "low" },
            { name: "Tamb", risk: "high" },
            { name: "Gndy", risk: "medium" },
            { name: "Mylp", risk: "low" },
            { name: "Chrm", risk: "medium" },
            { name: "Prng", risk: "high" },
          ].map((z) => (
            <div
              key={z.name}
              className={`flex items-center justify-center rounded p-2 text-[10px] font-bold ${
                z.risk === "high"
                  ? "bg-destructive/20 text-destructive"
                  : z.risk === "medium"
                  ? "bg-warning/20 text-warning"
                  : "bg-success/20 text-success"
              }`}
            >
              {z.name}
            </div>
          ))}
        </div>
        <div className="mt-2 flex justify-center gap-3 text-[10px] text-muted-foreground">
          <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-sm bg-destructive" />High</span>
          <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-sm bg-warning" />Medium</span>
          <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-sm bg-success" />Low</span>
        </div>
      </div>
    </aside>
  );
};
