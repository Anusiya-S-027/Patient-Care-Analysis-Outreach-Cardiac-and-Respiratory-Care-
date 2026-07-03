import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/app-shell";
import { PageHeader } from "@/components/page-header";
import { KpiCard } from "@/components/kpi-card";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { PhoneCall, PhoneIncoming, PhoneMissed, RotateCw } from "lucide-react";
import { outreach, callStats } from "@/lib/mock-data";

export const Route = createFileRoute("/outreach-center")({
  head: () => ({ meta: [{ title: "Outreach Center — CardioPulse AI" }] }),
  component: Outreach,
});

function Outreach() {
  return (
    <AppShell>
      <PageHeader title="AI Outreach Center" description="Automated voice outreach for medication, appointments, and care coordination." />

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <KpiCard title="Calls Made" value={callStats.made} delta="Today" icon={PhoneCall} tone="primary" index={0} />
        <KpiCard title="Successful Calls" value={callStats.successful} delta={`${Math.round(callStats.successful/callStats.made*100)}% success`} icon={PhoneIncoming} tone="success" index={1} />
        <KpiCard title="Missed Calls" value={callStats.missed} delta="Auto-retry queued" icon={PhoneMissed} tone="danger" index={2} />
        <KpiCard title="Follow-Ups" value={callStats.followUps} delta="Scheduled" icon={RotateCw} tone="info" index={3} />
      </div>

      <Card className="soft-card mt-6 rounded-2xl">
        <CardHeader><CardTitle className="text-base">Call Logs</CardTitle></CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Patient</TableHead>
                <TableHead>Call Type</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Duration</TableHead>
                <TableHead>Outcome</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {outreach.map(o => (
                <TableRow key={o.id}>
                  <TableCell className="font-medium">{o.patient}</TableCell>
                  <TableCell><Badge variant="outline">{o.type}</Badge></TableCell>
                  <TableCell>
                    <Badge variant={o.status === "Completed" ? "secondary" : o.status === "Missed" ? "outline" : "destructive"}>
                      {o.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="font-mono text-xs">{o.duration}</TableCell>
                  <TableCell className="text-sm text-muted-foreground">{o.outcome}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </AppShell>
  );
}
