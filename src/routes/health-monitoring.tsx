import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/app-shell";
import { PageHeader } from "@/components/page-header";
import { KpiCard } from "@/components/kpi-card";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Heart, Activity, Droplets, Wind, Zap } from "lucide-react";
import { heartRateTrend, bpTrend, spo2Trend, weeklyTrend } from "@/lib/mock-data";
import { Badge } from "@/components/ui/badge";
import {
  ResponsiveContainer, LineChart, Line, AreaChart, Area, BarChart, Bar,
  XAxis, YAxis, Tooltip, CartesianGrid, Legend,
} from "recharts";

export const Route = createFileRoute("/health-monitoring")({
  head: () => ({ meta: [{ title: "Health Monitoring — CardioPulse AI" }] }),
  component: Monitoring,
});

const axisProps = { stroke: "currentColor", className: "text-muted-foreground text-xs", tickLine: false, axisLine: false };
const tooltipStyle = { background: "var(--card)", border: "1px solid var(--border)", borderRadius: 12, fontSize: 12 };

function Monitoring() {
  return (
    <AppShell>
      <PageHeader title="Health Monitoring" description="Live vitals streaming from connected wearables and devices." />

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-5">
        <KpiCard title="Avg Heart Rate" value="78 bpm" delta="Normal sinus" icon={Heart} tone="danger" index={0} />
        <KpiCard title="Avg BP" value="124/82" delta="Pre-hypertensive" icon={Activity} tone="primary" index={1} />
        <KpiCard title="Avg SpO₂" value="96%" delta="Within range" icon={Droplets} tone="success" index={2} />
        <KpiCard title="Resp. Rate" value="17 rpm" delta="Normal" icon={Wind} tone="info" index={3} />
        <KpiCard title="ECG Status" value="Stable" delta="No arrhythmia" icon={Zap} tone="warning" index={4} />
      </div>

      <Card className="soft-card mt-6 rounded-2xl">
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle className="text-base">Live Monitoring</CardTitle>
            <p className="text-xs text-muted-foreground">Real-time vitals · refresh every 5s</p>
          </div>
          <Badge variant="outline" className="gap-1.5"><span className="h-2 w-2 rounded-full bg-success animate-pulse" /> Live</Badge>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={bpTrend}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-border" vertical={false} />
              <XAxis dataKey="time" {...axisProps} /><YAxis {...axisProps} />
              <Tooltip contentStyle={tooltipStyle} /><Legend wrapperStyle={{ fontSize: 12 }} />
              <Line type="monotone" dataKey="systolic" stroke="#2563EB" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="diastolic" stroke="#0EA5E9" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-2">
        <Card className="soft-card rounded-2xl">
          <CardHeader className="pb-2"><CardTitle className="text-sm">Weekly Trends</CardTitle></CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={240}>
              <BarChart data={weeklyTrend}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-border" vertical={false} />
                <XAxis dataKey="day" {...axisProps} /><YAxis {...axisProps} />
                <Tooltip contentStyle={tooltipStyle} /><Legend wrapperStyle={{ fontSize: 12 }} />
                <Bar dataKey="hr" name="Heart Rate" fill="#EF4444" radius={[6,6,0,0]} />
                <Bar dataKey="bp" name="BP Systolic" fill="#2563EB" radius={[6,6,0,0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
        <Card className="soft-card rounded-2xl">
          <CardHeader className="pb-2"><CardTitle className="text-sm">Monthly SpO₂ Pattern</CardTitle></CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={240}>
              <AreaChart data={[...spo2Trend, ...heartRateTrend].slice(0,15).map((d,i)=>({ d:i+1, v: 92+Math.round(Math.random()*7) }))}>
                <defs><linearGradient id="m1" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#22C55E" stopOpacity={0.4} /><stop offset="100%" stopColor="#22C55E" stopOpacity={0} /></linearGradient></defs>
                <CartesianGrid strokeDasharray="3 3" className="stroke-border" vertical={false} />
                <XAxis dataKey="d" {...axisProps} /><YAxis domain={[88,100]} {...axisProps} />
                <Tooltip contentStyle={tooltipStyle} />
                <Area type="monotone" dataKey="v" stroke="#22C55E" fill="url(#m1)" />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}
