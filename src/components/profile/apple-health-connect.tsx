"use client";

import { useState } from "react";
import { format } from "date-fns";
import { Activity, Heart, Moon, Footprints, Sparkles, RefreshCw, Unlink } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useAppleConnection } from "@/hooks/use-apple-connection";
import { useLocale } from "@/components/providers/locale-provider";
import { cn } from "@/lib/utils";
import type { AppleTrackerMetrics } from "@/types/auth";

const METRIC_KEYS: (keyof AppleTrackerMetrics)[] = [
  "sleep",
  "steps",
  "heartRate",
  "mindfulMinutes",
  "activityRings",
];

const METRIC_ICONS = {
  sleep: Moon,
  steps: Footprints,
  heartRate: Heart,
  mindfulMinutes: Sparkles,
  activityRings: Activity,
};

export function AppleHealthConnect() {
  const { t } = useLocale();
  const { connection, ready, connect, disconnect, updateMetrics, syncNow } = useAppleConnection();
  const [syncing, setSyncing] = useState(false);

  if (!ready) return null;

  const labels = t.apple.metrics;

  const handleSync = () => {
    setSyncing(true);
    setTimeout(() => {
      syncNow();
      setSyncing(false);
    }, 800);
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-start justify-between gap-3">
          <div>
            <CardTitle className="text-base flex items-center gap-2">
              <svg viewBox="0 0 24 24" className="h-4 w-4 fill-foreground" aria-hidden>
                <path d="M17.05 20.28c-.98.95-2.05.88-3.08.4-1.09-.5-2.08-.48-3.24 0-1.44.62-2.2.44-3.06-.4C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
              </svg>
              {t.apple.healthTitle}
            </CardTitle>
            <CardDescription className="mt-1">{t.apple.healthDesc}</CardDescription>
          </div>
          {connection.connected && (
            <Badge variant="verified">{t.apple.connected}</Badge>
          )}
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {!connection.connected ? (
          <>
            <p className="text-sm text-muted-foreground">{t.apple.connectPrompt}</p>
            <Button className="w-full bg-black text-white hover:bg-black/90" onClick={() => connect()}>
              {t.apple.connectButton}
            </Button>
            <p className="text-xs text-muted-foreground">{t.apple.privacyNote}</p>
          </>
        ) : (
          <>
            <div className="rounded-xl bg-muted/50 p-3 text-sm space-y-1">
              <p>
                <span className="text-muted-foreground">{t.apple.accountLabel}: </span>
                {connection.appleIdHint}
              </p>
              {connection.lastSyncAt && (
                <p className="text-xs text-muted-foreground">
                  {t.apple.lastSync}: {format(new Date(connection.lastSyncAt), "MMM d, yyyy · h:mm a")}
                </p>
              )}
            </div>

            <div>
              <p className="text-sm font-medium mb-3">{t.apple.chooseMetrics}</p>
              <div className="space-y-2">
                {METRIC_KEYS.map((key) => {
                  const Icon = METRIC_ICONS[key];
                  const enabled = connection.metrics[key];
                  return (
                    <label
                      key={key}
                      className={cn(
                        "flex items-center justify-between rounded-xl border p-3 cursor-pointer transition-colors",
                        enabled ? "border-primary/30 bg-primary/5" : "border-border"
                      )}
                    >
                      <span className="flex items-center gap-2 text-sm">
                        <Icon className="h-4 w-4 text-primary" />
                        {labels[key]}
                      </span>
                      <input
                        type="checkbox"
                        checked={enabled}
                        onChange={(e) => updateMetrics({ [key]: e.target.checked })}
                        className="accent-primary"
                      />
                    </label>
                  );
                })}
              </div>
            </div>

            {connection.healthKitNote && (
              <p className="text-xs text-muted-foreground italic">{connection.healthKitNote}</p>
            )}

            <div className="flex flex-wrap gap-2 pt-1">
              <Button variant="outline" size="sm" onClick={handleSync} disabled={syncing}>
                <RefreshCw className={cn("h-4 w-4", syncing && "animate-spin")} />
                {t.apple.syncNow}
              </Button>
              <Button variant="outline" size="sm" className="text-destructive" onClick={disconnect}>
                <Unlink className="h-4 w-4" />
                {t.apple.disconnect}
              </Button>
            </div>

            <p className="text-xs text-muted-foreground">{t.apple.webLimitNote}</p>
          </>
        )}
      </CardContent>
    </Card>
  );
}
