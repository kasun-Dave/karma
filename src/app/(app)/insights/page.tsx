"use client";

import { motion } from "framer-motion";
import { PageHeader, SafetyBanner } from "@/components/layout/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { DEMO_INSIGHTS } from "@/data/mock";
import { MICROCOPY } from "@/lib/constants";

function BarChart({ data, label }: { data: { label: string; value: number }[]; label: string }) {
  return (
    <div className="space-y-2">
      <p className="text-xs font-medium text-muted-foreground">{label}</p>
      {data.map((d) => (
        <div key={d.label} className="flex items-center gap-3">
          <span className="text-xs w-16 shrink-0">{d.label}</span>
          <div className="flex-1 h-2 rounded-full bg-muted overflow-hidden">
            <div className="h-full bg-primary/60 rounded-full" style={{ width: `${d.value * 10}%` }} />
          </div>
        </div>
      ))}
    </div>
  );
}

export default function InsightsPage() {
  return (
    <main className="px-4 lg:px-8 py-8 max-w-3xl mx-auto space-y-6">
      <PageHeader title="Insights" description="Patterns to notice — not conclusions." />
      <SafetyBanner />

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Your recent rhythm</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">{DEMO_INSIGHTS.rhythm}</p>
          </CardContent>
        </Card>

        <div className="grid md:grid-cols-2 gap-4">
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            <Card className="h-full">
              <CardHeader><CardTitle className="text-base">Emotional trends</CardTitle></CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">{DEMO_INSIGHTS.emotionalTrend}</p>
                <BarChart
                  label="Emotions this week"
                  data={[
                    { label: "Calm", value: 6 },
                    { label: "Heavy", value: 4 },
                    { label: "Tired", value: 5 },
                    { label: "Hopeful", value: 7 },
                  ]}
                />
              </CardContent>
            </Card>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            <Card className="h-full">
              <CardHeader><CardTitle className="text-base">Energy and sleep</CardTitle></CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">{DEMO_INSIGHTS.energySleep}</p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            <Card className="h-full">
              <CardHeader><CardTitle className="text-base">Meditation consistency</CardTitle></CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">{DEMO_INSIGHTS.meditation}</p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
            <Card className="h-full">
              <CardHeader><CardTitle className="text-base">Repeating journal themes</CardTitle></CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {DEMO_INSIGHTS.journalThemes.map((t) => (
                    <Badge key={t} variant="secondary">{t}</Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        <Card>
          <CardHeader><CardTitle className="text-base">Helpful activities</CardTitle></CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {DEMO_INSIGHTS.helpfulActivities.map((a) => (
                <li key={a} className="text-sm flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                  {a}
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <p className="text-xs text-muted-foreground text-center italic">{MICROCOPY.insightsDisclaimer}      </p>
    </main>
  );
}
