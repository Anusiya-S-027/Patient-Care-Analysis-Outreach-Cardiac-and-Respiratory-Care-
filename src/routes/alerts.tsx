import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/app-shell";
import { PageHeader } from "@/components/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { AlertTriangle, CheckCircle2 } from "lucide-react";
import { alerts } from "@/lib/mock-data";

export const Route = createFileRoute("/alerts")({
  head: () => ({ meta: [{ title: "Alerts — CardioPulse AI" }] }),
  component: AlertsPage,
});

const severities = ["Critical", "High", "Medium", "Low"] as const;

function AlertCard({ a }: { a: typeof alerts[0] }) {
  const critical = a.severity === "Critical";
  return (
    <Card className={`rounded-2xl ${critical ? "border-destructive/50 bg-destructive/5" : "soft-card"}`}>
      <CardContent className="p-4">
        <div className="flex items-start gap-3">
          <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
            critical ? "bg-destructive/20 text-destructive" :
            a.severity === "High" ? "bg-warning/20 text-warning" :
            a.severity === "Medium" ? "bg-info/20 text-info" : "bg-muted text-muted-foreground"
          }`}>
            <AlertTriangle className="h-5 w-5" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <p className="font-semibold">{a.patient}</p>
              <Badge variant={critical ? "destructive" : "secondary"} className="text-[10px]">{a.severity}</Badge>
              {critical && <span className="text-[10px] font-medium text-destructive uppercase animate-pulse">Urgent</span>}
            </div>
            <p className="mt-1 text-sm">{a.type}</p>
            <p className="mt-1 text-xs text-muted-foreground">Recommended: {a.action} · {a.time}</p>
          </div>
          <div className="flex gap-2">
            <Button size="sm" variant={critical ? "destructive" : "default"}>Respond</Button>
            <Button size="icon" variant="ghost" className="h-8 w-8"><CheckCircle2 className="h-4 w-4" /></Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function AlertsPage() {
  return (
    <AppShell>
      <PageHeader title="Alerts Center" description="Real-time clinical alerts requiring attention." />
      <Tabs defaultValue="all">
        <TabsList>
          <TabsTrigger value="all">All ({alerts.length})</TabsTrigger>
          {severities.map(s => (
            <TabsTrigger key={s} value={s}>{s} ({alerts.filter(a => a.severity === s).length})</TabsTrigger>
          ))}
        </TabsList>
        <TabsContent value="all" className="mt-4 space-y-3">
          {alerts.map(a => <AlertCard key={a.id} a={a} />)}
        </TabsContent>
        {severities.map(s => (
          <TabsContent key={s} value={s} className="mt-4 space-y-3">
            {alerts.filter(a => a.severity === s).map(a => <AlertCard key={a.id} a={a} />)}
            {alerts.filter(a => a.severity === s).length === 0 && (
              <Card className="soft-card rounded-2xl"><CardContent className="py-12 text-center text-muted-foreground text-sm">No {s.toLowerCase()} alerts.</CardContent></Card>
            )}
          </TabsContent>
        ))}
      </Tabs>
    </AppShell>
  );
}
