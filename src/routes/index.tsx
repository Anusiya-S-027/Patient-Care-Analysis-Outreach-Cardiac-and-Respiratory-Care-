import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/app-shell";
import { PageHeader } from "@/components/page-header";
import { KpiCard } from "@/components/kpi-card";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Users, AlertTriangle, PhoneCall, HeartPulse } from "lucide-react";
import {
  ResponsiveContainer, LineChart, Line, AreaChart, Area, BarChart, Bar,
  PieChart, Pie, Cell, XAxis, YAxis, Tooltip, CartesianGrid, Legend,
} from "recharts";
import {
  kpis, heartRateTrend, bpTrend, spo2Trend, riskDistribution,
  diseaseDistribution, alerts, appointments, patients, outreach,
} from "@/lib/mock-data";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [{ title: "Dashboard — CardioPulse AI" }] }),
  component: Dashboard,
});

const axisProps = { stroke: "currentColor", className: "text-muted-foreground text-xs", tickLine: false, axisLine: false };
const tooltipStyle = { background: "var(--card)", border: "1px solid var(--border)", borderRadius: 12, fontSize: 12 };

function ChartCard({ title, children, subtitle }: { title: string; subtitle?: string; children: React.ReactNode }) {
  return (
    <Card className="soft-card rounded-2xl">
      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-semibold">{title}</CardTitle>
        {subtitle && <p className="text-xs text-muted-foreground">{subtitle}</p>}
      </CardHeader>
      <CardContent>{children}</CardContent>
    </Card>
  );
}

function Dashboard() {
  return (
    <AppShell>
      <PageHeader title="Clinical Dashboard" description="Real-time overview of your patient cohort and AI activity." />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KpiCard title="Total Patients" value={kpis.totalPatients} delta="+3 this week" icon={Users} tone="primary" index={0} />
        <KpiCard title="High Risk Patients" value={kpis.highRisk} delta="2 escalated today" icon={HeartPulse} tone="danger" index={1} />
        <KpiCard title="Active Alerts" value={kpis.activeAlerts} delta="4 critical" icon={AlertTriangle} tone="warning" index={2} />
        <KpiCard title="Outreach Calls Today" value={kpis.callsToday} delta="82% success" icon={PhoneCall} tone="info" index={3} />
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-3">
        <ChartCard title="Heart Rate Trends" subtitle="Cohort average (bpm) · last 24h">
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={heartRateTrend}>
              <defs>
                <linearGradient id="hr" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#EF4444" stopOpacity={0.4} />
                  <stop offset="100%" stopColor="#EF4444" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" className="stroke-border" vertical={false} />
              <XAxis dataKey="time" {...axisProps} />
              <YAxis {...axisProps} />
              <Tooltip contentStyle={tooltipStyle} />
              <Area type="monotone" dataKey="value" stroke="#EF4444" strokeWidth={2} fill="url(#hr)" />
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Blood Pressure Trends" subtitle="Systolic / Diastolic mmHg">
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={bpTrend}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-border" vertical={false} />
              <XAxis dataKey="time" {...axisProps} />
              <YAxis {...axisProps} />
              <Tooltip contentStyle={tooltipStyle} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Line type="monotone" dataKey="systolic" stroke="#2563EB" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="diastolic" stroke="#0EA5E9" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="SpO₂ Trends" subtitle="Oxygen saturation %">
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={spo2Trend}>
              <defs>
                <linearGradient id="sp" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#22C55E" stopOpacity={0.4} />
                  <stop offset="100%" stopColor="#22C55E" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" className="stroke-border" vertical={false} />
              <XAxis dataKey="time" {...axisProps} />
              <YAxis domain={[88, 100]} {...axisProps} />
              <Tooltip contentStyle={tooltipStyle} />
              <Area type="monotone" dataKey="value" stroke="#22C55E" strokeWidth={2} fill="url(#sp)" />
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-2">
        <ChartCard title="Risk Distribution" subtitle="Patients by predicted risk level">
          <ResponsiveContainer width="100%" height={240}>
            <PieChart>
              <Pie data={riskDistribution} dataKey="value" nameKey="name" innerRadius={55} outerRadius={90} paddingAngle={3}>
                {riskDistribution.map((e) => <Cell key={e.name} fill={e.color} />)}
              </Pie>
              <Tooltip contentStyle={tooltipStyle} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Disease Distribution" subtitle="Conditions across active cohort">
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={diseaseDistribution} layout="vertical" margin={{ left: 30 }}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-border" horizontal={false} />
              <XAxis type="number" {...axisProps} />
              <YAxis type="category" dataKey="name" {...axisProps} width={140} />
              <Tooltip contentStyle={tooltipStyle} />
              <Bar dataKey="value" fill="#2563EB" radius={[0, 8, 8, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-2 xl:grid-cols-4">
        <Card className="soft-card rounded-2xl">
          <CardHeader className="pb-2"><CardTitle className="text-sm">Recent Alerts</CardTitle></CardHeader>
          <CardContent className="space-y-3">
            {alerts.slice(0, 4).map(a => (
              <div key={a.id} className="flex items-start gap-2 border-b border-border/60 pb-3 last:border-0 last:pb-0">
                <span className={`mt-1.5 h-2 w-2 rounded-full ${a.severity === "Critical" ? "bg-destructive" : a.severity === "High" ? "bg-warning" : "bg-info"}`} />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{a.patient}</p>
                  <p className="text-xs text-muted-foreground">{a.type}</p>
                </div>
                <span className="text-[10px] text-muted-foreground whitespace-nowrap">{a.time}</span>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="soft-card rounded-2xl">
          <CardHeader className="pb-2"><CardTitle className="text-sm">Upcoming Appointments</CardTitle></CardHeader>
          <CardContent className="space-y-3">
            {appointments.map(ap => (
              <div key={ap.id} className="flex items-center justify-between border-b border-border/60 pb-3 last:border-0 last:pb-0">
                <div>
                  <p className="text-sm font-medium">{ap.patient}</p>
                  <p className="text-xs text-muted-foreground">{ap.reason}</p>
                </div>
                <Badge variant="outline" className="text-[10px]">{ap.time}</Badge>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="soft-card rounded-2xl">
          <CardHeader className="pb-2"><CardTitle className="text-sm">Critical Patients</CardTitle></CardHeader>
          <CardContent className="space-y-3">
            {patients.filter(p => p.riskLevel === "Critical").slice(0, 4).map(p => (
              <div key={p.id} className="flex items-center justify-between border-b border-border/60 pb-3 last:border-0 last:pb-0">
                <div>
                  <p className="text-sm font-medium">{p.name}</p>
                  <p className="text-xs text-muted-foreground">{p.disease}</p>
                </div>
                <Badge variant="destructive" className="text-[10px]">Risk {p.riskScore}</Badge>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="soft-card rounded-2xl">
          <CardHeader className="pb-2"><CardTitle className="text-sm">Recent Outreach</CardTitle></CardHeader>
          <CardContent className="space-y-3">
            {outreach.slice(0, 4).map(o => (
              <div key={o.id} className="flex items-center justify-between border-b border-border/60 pb-3 last:border-0 last:pb-0">
                <div className="min-w-0">
                  <p className="text-sm font-medium truncate">{o.patient}</p>
                  <p className="text-xs text-muted-foreground truncate">{o.type}</p>
                </div>
                <Badge variant={o.status === "Completed" ? "secondary" : o.status === "Missed" ? "outline" : "destructive"} className="text-[10px]">{o.status}</Badge>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}
