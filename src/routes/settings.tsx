import { createFileRoute } from "@tanstack/react-router";
import { AppShell } from "@/components/app-shell";
import { PageHeader } from "@/components/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";

export const Route = createFileRoute("/settings")({
  head: () => ({ meta: [{ title: "Settings — CardioPulse AI" }] }),
  component: SettingsPage,
});

function SettingsPage() {
  return (
    <AppShell>
      <PageHeader title="Settings" description="Manage your profile, notifications, and security preferences." />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <Card className="soft-card rounded-2xl">
          <CardHeader><CardTitle className="text-base">Doctor Profile</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-4">
              <Avatar className="h-16 w-16">
                <AvatarFallback className="bg-[var(--gradient-primary)] text-primary-foreground text-lg font-semibold">DR</AvatarFallback>
              </Avatar>
              <Button variant="outline" size="sm">Upload photo</Button>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div><Label htmlFor="fn">First name</Label><Input id="fn" defaultValue="Anika" /></div>
              <div><Label htmlFor="ln">Last name</Label><Input id="ln" defaultValue="Rao" /></div>
              <div className="col-span-2"><Label htmlFor="em">Email</Label><Input id="em" defaultValue="anika.rao@cardiopulse.ai" /></div>
              <div><Label htmlFor="sp">Specialty</Label><Input id="sp" defaultValue="Cardiology" /></div>
              <div><Label htmlFor="hp">Hospital</Label><Input id="hp" defaultValue="Apollo Heart Institute" /></div>
            </div>
            <Button>Save profile</Button>
          </CardContent>
        </Card>

        <Card className="soft-card rounded-2xl">
          <CardHeader><CardTitle className="text-base">Notification Settings</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            {[
              ["Critical alerts", "Push notifications for life-threatening events", true],
              ["High-risk patient updates", "Daily digest of high-risk patient changes", true],
              ["Appointment reminders", "Notifications 30 min before each appointment", true],
              ["Outreach call summaries", "Summary of AI calls completed each day", false],
              ["Weekly analytics report", "Email summary every Monday", true],
            ].map(([t, d, on]) => (
              <div key={t as string} className="flex items-center justify-between">
                <div className="min-w-0 pr-4">
                  <p className="text-sm font-medium">{t}</p>
                  <p className="text-xs text-muted-foreground">{d}</p>
                </div>
                <Switch defaultChecked={on as boolean} />
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="soft-card rounded-2xl">
          <CardHeader><CardTitle className="text-base">Appearance</CardTitle></CardHeader>
          <CardContent className="space-y-4 text-sm">
            <div className="flex items-center justify-between">
              <div><p className="font-medium">Dark mode</p><p className="text-xs text-muted-foreground">Toggle from the top nav bar.</p></div>
              <Switch onCheckedChange={(v) => document.documentElement.classList.toggle("dark", v)} />
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div><p className="font-medium">Compact density</p><p className="text-xs text-muted-foreground">Reduce padding on tables and cards.</p></div>
              <Switch />
            </div>
          </CardContent>
        </Card>

        <Card className="soft-card rounded-2xl">
          <CardHeader><CardTitle className="text-base">Security</CardTitle></CardHeader>
          <CardContent className="space-y-3">
            <div><Label htmlFor="cp">Current password</Label><Input id="cp" type="password" /></div>
            <div><Label htmlFor="np">New password</Label><Input id="np" type="password" /></div>
            <div className="flex items-center justify-between pt-2">
              <div><p className="text-sm font-medium">Two-factor authentication</p><p className="text-xs text-muted-foreground">Required for HIPAA compliance.</p></div>
              <Switch defaultChecked />
            </div>
            <Button>Update password</Button>
          </CardContent>
        </Card>
      </div>
    </AppShell>
  );
}
