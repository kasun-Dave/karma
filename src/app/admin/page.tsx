"use client";

import { Users, Activity, Flower2, Calendar, Shield, CheckCircle, Flag } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BrandLogo } from "@/components/layout/brand-logo";
import { DEMO_ADMIN_STATS, DEMO_PROFESSIONALS } from "@/data/mock";

const stats = [
  { label: "Total users", value: DEMO_ADMIN_STATS.totalUsers, icon: Users },
  { label: "Daily check-ins", value: DEMO_ADMIN_STATS.dailyCheckins, icon: Activity },
  { label: "Meditation completions", value: DEMO_ADMIN_STATS.meditationCompletions, icon: Flower2 },
  { label: "Bookings", value: DEMO_ADMIN_STATS.consultationBookings, icon: Calendar },
];

export default function AdminPage() {
  const pending = DEMO_PROFESSIONALS.filter((p) => !p.verified);

  return (
    <div className="min-h-screen">
      <header className="border-b border-border/60 bg-background/75 backdrop-blur-md px-6 py-4">
        <BrandLogo href="/home" size="sm" className="mb-1" />
        <p className="text-sm text-muted-foreground">Admin — protected route</p>
      </header>

      <main className="p-6 max-w-6xl mx-auto space-y-8">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((s) => (
            <Card key={s.label}>
              <CardContent className="p-4 flex items-center gap-4">
                <s.icon className="h-8 w-8 text-primary/60" />
                <div>
                  <p className="text-2xl font-medium">{s.value.toLocaleString()}</p>
                  <p className="text-xs text-muted-foreground">{s.label}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <CheckCircle className="h-4 w-4" /> Verification queue
                <Badge>{DEMO_ADMIN_STATS.pendingVerifications}</Badge>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {pending.map((p) => (
                <div key={p.id} className="flex items-center justify-between text-sm border-b border-border pb-2">
                  <div>
                    <p className="font-medium">{p.name}</p>
                    <p className="text-xs text-muted-foreground">{p.type}</p>
                  </div>
                  <Badge variant="outline">Pending</Badge>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <Flag className="h-4 w-4" /> Safety flag review
                <Badge variant="destructive">{DEMO_ADMIN_STATS.safetyFlags}</Badge>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="text-sm border-b border-border pb-2">
                <p className="font-medium">Elevated signal — user #1042</p>
                <p className="text-xs text-muted-foreground">Crisis UI shown · Awaiting review</p>
              </div>
              <div className="text-sm">
                <p className="font-medium">Elevated signal — user #891</p>
                <p className="text-xs text-muted-foreground">Reviewed · Resources provided</p>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <Shield className="h-4 w-4" /> Content management
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-4">
              Manage meditations, journal prompts, and localized content. Journal entries are never exposed to admins by default.
            </p>
            <div className="flex gap-2">
              <Badge variant="secondary">8 meditations</Badge>
              <Badge variant="secondary">4 journal prompts</Badge>
              <Badge variant="secondary">EN + SI locales</Badge>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle className="text-base">Audit log</CardTitle></CardHeader>
          <CardContent>
            <div className="text-xs space-y-2 font-mono text-muted-foreground">
              <p>[2026-06-25 09:12] user:1042 — data_export_requested</p>
              <p>[2026-06-25 08:45] admin:1 — professional_verified p3</p>
              <p>[2026-06-24 22:30] user:891 — safety_flag_created elevated</p>
              <p>[2026-06-24 18:15] user:556 — consent_updated analytics=false</p>
            </div>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
