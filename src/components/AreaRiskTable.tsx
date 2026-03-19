import { motion } from "framer-motion";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

export interface AreaRisk {
  area: string;
  riskLevel: "High" | "Medium" | "Low";
  riskScore: number;
  status: string;
  incidents: number;
}

interface Props {
  data: AreaRisk[];
}

const riskBadge = {
  High: "bg-destructive/15 text-destructive border-destructive/30",
  Medium: "bg-warning/15 text-warning border-warning/30",
  Low: "bg-success/15 text-success border-success/30",
};

const statusBadge: Record<string, string> = {
  Unsafe: "text-destructive",
  Moderate: "text-warning",
  Safe: "text-success",
};

export const AreaRiskTable = ({ data }: Props) => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    className="rounded-lg border border-border bg-card p-5"
  >
    <h3 className="mb-4 font-display text-sm font-semibold uppercase tracking-wider text-foreground">
      Area Risk Analysis
    </h3>
    <Table>
      <TableHeader>
        <TableRow className="border-border hover:bg-transparent">
          <TableHead className="text-muted-foreground">Area Name</TableHead>
          <TableHead className="text-muted-foreground">Risk Level</TableHead>
          <TableHead className="text-muted-foreground">Score</TableHead>
          <TableHead className="text-muted-foreground">Status</TableHead>
          <TableHead className="text-right text-muted-foreground">Incidents</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {data.map((row) => (
          <TableRow key={row.area} className="border-border">
            <TableCell className="font-medium text-foreground">{row.area}</TableCell>
            <TableCell>
              <span className={`inline-flex rounded-full border px-2.5 py-0.5 text-xs font-semibold ${riskBadge[row.riskLevel]}`}>
                {row.riskLevel}
              </span>
            </TableCell>
            <TableCell className="font-display font-bold text-foreground">{row.riskScore}</TableCell>
            <TableCell className={`font-medium ${statusBadge[row.status] || "text-muted-foreground"}`}>{row.status}</TableCell>
            <TableCell className="text-right font-display text-foreground">{row.incidents}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  </motion.div>
);
