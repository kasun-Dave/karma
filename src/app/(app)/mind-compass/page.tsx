"use client";

import { motion } from "framer-motion";
import { BentoPageLayout } from "@/components/layout/bento-page-layout";
import { SafetyBanner } from "@/components/layout/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MIND_COMPASS_CATEGORIES, MICROCOPY } from "@/lib/constants";
import { DEMO_MIND_COMPASS } from "@/data/mock";
import Link from "next/link";

function TrendLine({ data }: { data: number[] }) {
  const max = 10;
  const w = 120;
  const h = 40;
  const points = data
    .map((v, i) => {
      const x = (i / (data.length - 1)) * w;
      const y = h - (v / max) * h;
      return `${x},${y}`;
    })
    .join(" ");

  return (
    <svg width={w} height={h} className="text-primary">
      <polyline fill="none" stroke="currentColor" strokeWidth="2" points={points} opacity="0.6" />
    </svg>
  );
}

export default function MindCompassPage() {
  return (
    <BentoPageLayout
      title="Mind Compass"
      description="Your inner patterns — reflections, not diagnoses."
      heroImage="beachJoy"
      glassStat="5"
      glassStatLabel="Life areas tracked gently over time"
      exploreHref="/mind-compass"
      sideText={MICROCOPY.patternsTime}
    >
      <div className="space-y-6">
      <SafetyBanner />

        <div className="grid md:grid-cols-2 gap-4">
          {MIND_COMPASS_CATEGORIES.map((cat, i) => {
            const snapshot = DEMO_MIND_COMPASS.find((s) => s.category === cat.id);
            return (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <Card className="h-full">
                  <CardHeader className="pb-2">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-base">{cat.label}</CardTitle>
                      {snapshot && (
                        <Badge variant="secondary">{snapshot.confidence}</Badge>
                      )}
                    </div>
                    <p className="text-xs text-muted-foreground">{cat.description}</p>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {snapshot && (
                      <>
                        <TrendLine data={snapshot.trend} />
                        <p className="text-sm">{snapshot.reflection}</p>
                        <div>
                          <p className="text-xs font-medium text-muted-foreground mb-1">Things you have noticed</p>
                          <ul className="text-xs text-muted-foreground space-y-1">
                            {snapshot.evidence.map((e) => (
                              <li key={e}>· {e}</li>
                            ))}
                          </ul>
                        </div>
                        <div className="rounded-xl bg-muted/50 p-3">
                          <p className="text-xs font-medium mb-1">A possible area to explore</p>
                          <p className="text-sm">{snapshot.microExperiment}</p>
                        </div>
                      </>
                    )}
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* Timeline */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Your timeline</CardTitle>
            <p className="text-sm text-muted-foreground">Key moods, journal themes, and activities</p>
          </CardHeader>
          <CardContent>
            <div className="space-y-4 border-l-2 border-border ml-3 pl-6">
              {[
                { date: "Today", event: "Check-in: calm, hopeful", type: "mood" },
                { date: "Yesterday", event: "Journal: 'Small relief' — evening walk", type: "journal" },
                { date: "2 days ago", event: "Meditation: Two-Minute Reset completed", type: "meditation" },
                { date: "3 days ago", event: "Check-in: tired, heavy — stress 7/10", type: "mood" },
                { date: "4 days ago", event: "Journal: 'What felt heavy' — work stress", type: "journal" },
              ].map((item) => (
                <div key={item.date + item.event} className="relative">
                  <div className="absolute -left-[31px] top-1 h-3 w-3 rounded-full bg-primary/40 border-2 border-background" />
                  <p className="text-xs text-muted-foreground">{item.date}</p>
                  <p className="text-sm">{item.event}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <p className="text-xs text-muted-foreground text-center italic">
          {MICROCOPY.patternsTime}
        </p>
      </div>
    </BentoPageLayout>
  );
}
