import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { useMemo } from "react";

export const AnalyticsDashboard = ({ scans }: { scans: any[] }) => {
  const total = scans.length;
  const highRisk = scans.filter(s => s.notes?.toLowerCase().includes("high risk") || s.annotation).length;
  const byPatient = useMemo(() => {
    const map: Record<string, number> = {};
    scans.forEach(s => { map[s.patient] = (map[s.patient] || 0) + 1; });
    return map;
  }, [scans]);

  return (
    <Card className="mb-8">
      <CardHeader>
        <CardTitle>Analytics</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
          <div className="bg-primary/10 rounded p-4 text-center">
            <div className="text-2xl font-bold">{total}</div>
            <div className="text-xs text-muted-foreground">Total Scans</div>
          </div>
          <div className="bg-destructive/10 rounded p-4 text-center">
            <div className="text-2xl font-bold">{highRisk}</div>
            <div className="text-xs text-muted-foreground">High Risk (flagged)</div>
          </div>
          <div className="bg-secondary/10 rounded p-4 text-center col-span-2">
            <div className="text-xs text-muted-foreground mb-1">Scans by Patient</div>
            <div className="flex flex-wrap gap-2">
              {Object.entries(byPatient).map(([p, n]) => (
                <span key={p} className="bg-card border px-2 py-1 rounded text-xs">{p}: {n}</span>
              ))}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
