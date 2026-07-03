import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/app-shell";
import { PageHeader } from "@/components/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { predictions, patients } from "@/lib/mock-data";
import { motion } from "framer-motion";

export const Route = createFileRoute("/risk-predictions")({
  head: () => ({ meta: [{ title: "Risk Predictions — CardioPulse AI" }] }),
  component: Risk,
});

function Risk() {
  return (
    <AppShell>
      <PageHeader title="AI Risk Predictions" description="Ensemble model predictions across cardiopulmonary risk categories." />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {predictions.map((p, i) => (
          <motion.div key={p.name}
            initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i*0.06 }}>
            <Card className="soft-card rounded-2xl overflow-hidden">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm">{p.name}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-4xl font-bold tracking-tight" style={{ color: p.color }}>{p.risk}%</p>
                <p className="mt-1 text-xs text-muted-foreground">Confidence: {p.confidence}%</p>
                <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-muted">
                  <motion.div initial={{ width: 0 }} animate={{ width: `${p.risk}%` }} transition={{ delay: i*0.06 + 0.2, duration: 0.6 }} className="h-full rounded-full" style={{ background: p.color }} />
                </div>
                <Badge variant="outline" className="mt-3 text-[10px]" style={{ color: p.color, borderColor: p.color }}>
                  {p.risk > 40 ? "Elevated" : p.risk > 20 ? "Moderate" : "Low"}
                </Badge>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <Card className="soft-card mt-6 rounded-2xl">
        <CardHeader><CardTitle className="text-base">Prediction History</CardTitle></CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Patient</TableHead>
                <TableHead>Disease</TableHead>
                <TableHead>Risk Score</TableHead>
                <TableHead>Predicted Outcome</TableHead>
                <TableHead>Confidence</TableHead>
                <TableHead>Date</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {patients.slice(0, 8).map((p, i) => (
                <TableRow key={p.id}>
                  <TableCell className="font-medium">{p.name}</TableCell>
                  <TableCell className="text-muted-foreground">{p.disease}</TableCell>
                  <TableCell>{p.riskScore}/100</TableCell>
                  <TableCell><Badge variant={p.riskLevel === "Critical" ? "destructive" : "secondary"}>{p.riskLevel}</Badge></TableCell>
                  <TableCell>{85 + (i % 10)}%</TableCell>
                  <TableCell className="text-xs text-muted-foreground">{new Date(Date.now() - i*86400000).toLocaleDateString()}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </AppShell>
  );
}
