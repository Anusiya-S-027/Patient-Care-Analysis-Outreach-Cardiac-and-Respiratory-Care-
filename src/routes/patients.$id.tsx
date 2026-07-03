import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { AppShell } from "@/components/app-shell";
import { PageHeader } from "@/components/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Heart, Activity, Droplets, Wind, Brain } from "lucide-react";
import { patients, heartRateTrend, bpTrend, spo2Trend } from "@/lib/mock-data";
import {
  ResponsiveContainer, LineChart, Line, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid, Legend,
} from "recharts";

export const Route = createFileRoute("/patients/$id")({
  head: ({ params }) => ({ meta: [{ title: `Patient ${params.id} — CardioPulse AI` }] }),
  loader: ({ params }) => {
    const p = patients.find(x => x.id === params.id);
    if (!p) throw notFound();
    return p;
  },
  component: PatientDetail,
  notFoundComponent: () => (
    <AppShell><div className="py-20 text-center"><p className="text-muted-foreground">Patient not found.</p><Button asChild className="mt-4"><Link to="/patients">Back</Link></Button></div></AppShell>
  ),
});

const axisProps = { stroke: "currentColor", className: "text-muted-foreground text-xs", tickLine: false, axisLine: false };
const tooltipStyle = { background: "var(--card)", border: "1px solid var(--border)", borderRadius: 12, fontSize: 12 };

function MetricCard({ icon: Icon, label, value, unit, tone }: any) {
  return (
    <Card className="soft-card rounded-2xl">
      <CardContent className="p-4">
        <div className="flex items-center gap-3">
          <div className={`flex h-10 w-10 items-center justify-center rounded-xl bg-${tone}/15 text-${tone}`}>
            <Icon className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs uppercase tracking-wider text-muted-foreground">{label}</p>
            <p className="text-xl font-bold">{value} <span className="text-xs text-muted-foreground font-normal">{unit}</span></p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function PatientDetail() {
  const p = Route.useLoaderData();

  return (
    <AppShell>
      <PageHeader
        title={p.name}
        description={`Patient ID: ${p.id} · ${p.disease}`}
        action={<Button asChild variant="outline" className="gap-2"><Link to="/patients"><ArrowLeft className="h-4 w-4" />Back to Patients</Link></Button>}
      />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Card className="soft-card rounded-2xl lg:col-span-2">
          <CardHeader><CardTitle className="text-base">Patient Information</CardTitle></CardHeader>
          <CardContent className="grid grid-cols-2 gap-4 text-sm sm:grid-cols-3">
            <div><p className="text-xs text-muted-foreground">Age</p><p className="font-medium">{p.age}</p></div>
            <div><p className="text-xs text-muted-foreground">Gender</p><p className="font-medium">{p.gender}</p></div>
            <div><p className="text-xs text-muted-foreground">Contact</p><p className="font-medium">{p.contact}</p></div>
            <div className="col-span-2 sm:col-span-3">
              <p className="text-xs text-muted-foreground mb-1">Medical History</p>
              <div className="flex flex-wrap gap-1.5">{p.history.map((h: string) => <Badge key={h} variant="outline">{h}</Badge>)}</div>
            </div>
            <div className="col-span-2 sm:col-span-3">
              <p className="text-xs text-muted-foreground mb-1">Current Medications</p>
              <div className="flex flex-wrap gap-1.5">{p.medications.map((m: string) => <Badge key={m} variant="secondary">{m}</Badge>)}</div>
            </div>
            <div className="col-span-2 sm:col-span-3">
              <p className="text-xs text-muted-foreground mb-1">Disease</p>
              <p className="font-medium">{p.disease}</p>
            </div>
          </CardContent>
        </Card>

        <Card className="soft-card rounded-2xl border-primary/30 bg-gradient-to-br from-primary/5 to-transparent">
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2"><Brain className="h-4 w-4 text-primary" />AI Risk Prediction</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center py-2">
              <p className="text-5xl font-bold tracking-tight">{p.riskScore}<span className="text-xl text-muted-foreground">/100</span></p>
              <Badge className="mt-2" variant={p.riskLevel === "Critical" ? "destructive" : "secondary"}>{p.riskLevel} Risk</Badge>
            </div>
            <div className="mt-4 rounded-lg bg-muted/50 p-3 text-xs text-muted-foreground">
              <p className="font-medium text-foreground mb-1">AI Explanation</p>
              Risk is driven primarily by elevated systolic blood pressure ({p.bpSystolic} mmHg),
              irregular heart rate variability, and adherence patterns observed over the past 14 days.
              Recommend cardiology follow-up within 7 days.
            </div>
          </CardContent>
        </Card>
      </div>

      <h2 className="mt-6 mb-3 text-sm font-semibold uppercase tracking-wider text-muted-foreground">Live Health Metrics</h2>
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <MetricCard icon={Heart} label="Heart Rate" value={p.heartRate} unit="bpm" tone="destructive" />
        <MetricCard icon={Activity} label="Blood Pressure" value={`${p.bpSystolic}/${p.bpDiastolic}`} unit="mmHg" tone="primary" />
        <MetricCard icon={Droplets} label="SpO₂" value={p.spo2} unit="%" tone="success" />
        <MetricCard icon={Wind} label="Respiratory" value={p.respiratoryRate} unit="rpm" tone="info" />
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Card className="soft-card rounded-2xl">
          <CardHeader className="pb-2"><CardTitle className="text-sm">Heart Rate History</CardTitle></CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={200}>
              <AreaChart data={heartRateTrend}>
                <defs><linearGradient id="hr2" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#EF4444" stopOpacity={0.4} /><stop offset="100%" stopColor="#EF4444" stopOpacity={0} /></linearGradient></defs>
                <CartesianGrid strokeDasharray="3 3" className="stroke-border" vertical={false} />
                <XAxis dataKey="time" {...axisProps} /><YAxis {...axisProps} />
                <Tooltip contentStyle={tooltipStyle} />
                <Area type="monotone" dataKey="value" stroke="#EF4444" fill="url(#hr2)" />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
        <Card className="soft-card rounded-2xl">
          <CardHeader className="pb-2"><CardTitle className="text-sm">Blood Pressure History</CardTitle></CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={bpTrend}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-border" vertical={false} />
                <XAxis dataKey="time" {...axisProps} /><YAxis {...axisProps} />
                <Tooltip contentStyle={tooltipStyle} /><Legend wrapperStyle={{ fontSize: 12 }} />
                <Line type="monotone" dataKey="systolic" stroke="#2563EB" dot={false} />
                <Line type="monotone" dataKey="diastolic" stroke="#0EA5E9" dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
        <Card className="soft-card rounded-2xl">
          <CardHeader className="pb-2"><CardTitle className="text-sm">Oxygen Saturation</CardTitle></CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={200}>
              <AreaChart data={spo2Trend}>
                <defs><linearGradient id="sp2" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#22C55E" stopOpacity={0.4} /><stop offset="100%" stopColor="#22C55E" stopOpacity={0} /></linearGradient></defs>
                <CartesianGrid strokeDasharray="3 3" className="stroke-border" vertical={false} />
                <XAxis dataKey="time" {...axisProps} /><YAxis domain={[88, 100]} {...axisProps} />
                <Tooltip contentStyle={tooltipStyle} />
                <Area type="monotone" dataKey="value" stroke="#22C55E" fill="url(#sp2)" />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}
