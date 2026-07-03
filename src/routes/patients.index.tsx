import { createFileRoute, Link } from "@tanstack/react-router";
import { AppShell } from "@/components/app-shell";
import { PageHeader } from "@/components/page-header";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import { Eye, Pencil, Trash2, Plus, Search } from "lucide-react";
import { useMemo, useState } from "react";
import { patients } from "@/lib/mock-data";

export const Route = createFileRoute("/patients/")({
  head: () => ({ meta: [{ title: "Patients — CardioPulse AI" }] }),
  component: PatientsPage,
});

function PatientsPage() {
  const [q, setQ] = useState("");
  const [disease, setDisease] = useState("all");
  const [risk, setRisk] = useState("all");
  const [page, setPage] = useState(1);
  const pageSize = 8;

  const filtered = useMemo(() => patients.filter(p =>
    (q === "" || p.name.toLowerCase().includes(q.toLowerCase()) || p.id.includes(q)) &&
    (disease === "all" || p.disease === disease) &&
    (risk === "all" || p.riskLevel === risk)
  ), [q, disease, risk]);

  const paged = filtered.slice((page-1)*pageSize, page*pageSize);
  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));

  return (
    <AppShell>
      <PageHeader
        title="Patient Management"
        description="Search, filter, and manage your patient cohort."
        action={<Button className="gap-2"><Plus className="h-4 w-4" />Add Patient</Button>}
      />

      <Card className="soft-card rounded-2xl p-4">
        <div className="flex flex-wrap gap-3">
          <div className="relative min-w-[240px] flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input placeholder="Search by name or ID…" className="pl-9" value={q} onChange={e => setQ(e.target.value)} />
          </div>
          <Select value={disease} onValueChange={setDisease}>
            <SelectTrigger className="w-[200px]"><SelectValue placeholder="Disease" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Diseases</SelectItem>
              {Array.from(new Set(patients.map(p => p.disease))).map(d => (
                <SelectItem key={d} value={d}>{d}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={risk} onValueChange={setRisk}>
            <SelectTrigger className="w-[160px]"><SelectValue placeholder="Risk" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Risk Levels</SelectItem>
              <SelectItem value="Low">Low</SelectItem>
              <SelectItem value="Medium">Medium</SelectItem>
              <SelectItem value="High">High</SelectItem>
              <SelectItem value="Critical">Critical</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="mt-4 overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Patient ID</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Age</TableHead>
                <TableHead>Disease</TableHead>
                <TableHead>Risk Score</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {paged.length === 0 ? (
                <TableRow><TableCell colSpan={7} className="text-center py-12 text-muted-foreground">No patients found.</TableCell></TableRow>
              ) : paged.map(p => (
                <TableRow key={p.id} className="hover:bg-muted/40">
                  <TableCell className="font-mono text-xs">{p.id}</TableCell>
                  <TableCell className="font-medium">{p.name}</TableCell>
                  <TableCell>{p.age}</TableCell>
                  <TableCell className="text-muted-foreground">{p.disease}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <div className="h-1.5 w-20 rounded-full bg-muted overflow-hidden">
                        <div className={`h-full ${p.riskLevel === "Critical" ? "bg-destructive" : p.riskLevel === "High" ? "bg-warning" : p.riskLevel === "Medium" ? "bg-info" : "bg-success"}`} style={{ width: `${p.riskScore}%` }} />
                      </div>
                      <span className="text-xs font-medium">{p.riskScore}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant={p.status === "Critical" ? "destructive" : p.status === "Monitoring" ? "secondary" : "outline"}>{p.status}</Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-1">
                      <Button asChild variant="ghost" size="icon" className="h-8 w-8">
                        <Link to="/patients/$id" params={{ id: p.id }}><Eye className="h-4 w-4" /></Link>
                      </Button>
                      <Button variant="ghost" size="icon" className="h-8 w-8"><Pencil className="h-4 w-4" /></Button>
                      <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive"><Trash2 className="h-4 w-4" /></Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>

        <div className="mt-4 flex items-center justify-between text-sm">
          <p className="text-muted-foreground">Page {page} of {totalPages} · {filtered.length} patients</p>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" disabled={page === 1} onClick={() => setPage(p => p-1)}>Previous</Button>
            <Button variant="outline" size="sm" disabled={page >= totalPages} onClick={() => setPage(p => p+1)}>Next</Button>
          </div>
        </div>
      </Card>
    </AppShell>
  );
}
