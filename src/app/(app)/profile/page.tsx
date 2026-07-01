"use client";

import { CRISIS_RESOURCES } from "@/lib/constants";
import { useEffect, useState } from "react";
import type { AuthUser } from "@/types/auth";
import { ButtonLink } from "@/components/ui/button-link";
import {
  Shield,
  Download,
  Trash2,
  Bell,
  Globe,
  Lock,
  FileText,
  AlertTriangle,
} from "lucide-react";
import { BentoPageLayout } from "@/components/layout/bento-page-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { useDemo } from "@/components/providers/demo-provider";
import { useLocale } from "@/components/providers/locale-provider";
import { LOCALES } from "@/lib/i18n";
import { AppleHealthConnect } from "@/components/profile/apple-health-connect";
import { getDemoAuthUser } from "@/services/auth-service";

export default function ProfilePage() {
  const { profile } = useDemo();
  const { t, locale, setLocale } = useLocale();
  const [notifications, setNotifications] = useState(true);
  const [analytics, setAnalytics] = useState(false);
  const [aiUsage, setAiUsage] = useState(true);
  const [authUser, setAuthUser] = useState<AuthUser | null>(null);

  useEffect(() => {
    setAuthUser(getDemoAuthUser());
  }, []);

  return (
    <BentoPageLayout
      title={t.nav.profile}
      description={t.pages.profileSettings}
      heroImage="floralPortrait"
      glassStat="3"
      glassStatLabel="Languages · privacy · Apple Health"
      exploreHref="/profile"
      sideText={t.microcopy.privateSpace}
    >
      <div className="space-y-6 max-w-2xl mx-auto">
        <Card>
          <CardHeader><CardTitle className="text-base">{t.pages.profileSettings}</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Preferred name</Label>
              <Input defaultValue={profile.preferredName} />
            </div>
            <div className="space-y-2">
              <Label>Email</Label>
              <Input
                defaultValue={authUser?.email ?? "you@example.com"}
                disabled
              />
              {authUser?.provider === "apple" && (
                <p className="text-xs text-muted-foreground flex items-center gap-1">
                  Signed in with Apple ID
                </p>
              )}
            </div>
            <div className="space-y-2">
              <Label className="flex items-center gap-2"><Globe className="h-4 w-4" /> {t.pages.language}</Label>
              <select
                className="w-full rounded-xl border border-input bg-background px-4 py-2 text-sm"
                value={locale}
                onChange={(e) => setLocale(e.target.value as typeof locale)}
              >
                {LOCALES.map((l) => (
                  <option key={l.code} value={l.code}>{t.language[l.code]}</option>
                ))}
              </select>
            </div>
            <Button size="sm">Save changes</Button>
          </CardContent>
        </Card>

        <AppleHealthConnect />

        <Card>
          <CardHeader><CardTitle className="text-base flex items-center gap-2"><Bell className="h-4 w-4" /> Notifications</CardTitle></CardHeader>
          <CardContent>
            <label className="flex items-center justify-between text-sm">
              <span>Daily check-in reminders</span>
              <input type="checkbox" checked={notifications} onChange={(e) => setNotifications(e.target.checked)} className="accent-primary" />
            </label>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle className="text-base flex items-center gap-2"><Lock className="h-4 w-4" /> Privacy center</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <label className="flex items-center justify-between text-sm">
              <span>Allow AI reflections on my data</span>
              <input type="checkbox" checked={aiUsage} onChange={(e) => setAiUsage(e.target.checked)} className="accent-primary" />
            </label>
            <label className="flex items-center justify-between text-sm">
              <span>Anonymized improvement analytics</span>
              <input type="checkbox" checked={analytics} onChange={(e) => setAnalytics(e.target.checked)} className="accent-primary" />
            </label>
            <div className="flex gap-2 pt-2">
              <Button variant="outline" size="sm"><Download className="h-4 w-4" /> Export my data</Button>
              <Button variant="outline" size="sm" className="text-destructive"><Trash2 className="h-4 w-4" /> Delete account</Button>
            </div>
          </CardContent>
        </Card>

        <Card className="border-sand/30">
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <Shield className="h-4 w-4" /> Emergency support
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <p className="text-sm text-muted-foreground">{CRISIS_RESOURCES.message}</p>
            {CRISIS_RESOURCES.actions.map((a) => (
              <ButtonLink key={a.label} href={a.href} variant="outline" className="w-full justify-start">
                {a.label}
              </ButtonLink>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle className="text-base flex items-center gap-2"><FileText className="h-4 w-4" /> Consent history</CardTitle></CardHeader>
          <CardContent>
            <div className="text-sm space-y-2 text-muted-foreground">
              <p>Privacy terms accepted — {new Date().toLocaleDateString()}</p>
              <p>AI reflection consent — enabled</p>
            </div>
          </CardContent>
        </Card>

        <div className="flex items-start gap-3 rounded-xl border border-border p-4 text-sm">
          <AlertTriangle className="h-4 w-4 text-muted-foreground shrink-0 mt-0.5" />
          <p className="text-muted-foreground">
            WAY is not a medical or therapeutic service. AI reflections are not diagnosis or therapy.
          </p>
        </div>
      </div>
    </BentoPageLayout>
  );
}
