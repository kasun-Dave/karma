"use client";

import { motion } from "framer-motion";
import { ButtonLink } from "@/components/ui/button-link";
import {
  ArrowRight,
  Compass,
  Flower2,
  BookOpen,
  Flame,
  Map,
} from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useDemo } from "@/components/providers/demo-provider";
import { useLocale } from "@/components/providers/locale-provider";
import { getGreeting, cn } from "@/lib/utils";
import { EMOTION_CHIPS } from "@/lib/constants";
import { DEMO_MIND_COMPASS } from "@/data/mock";

export default function HomePage() {
  const { profile } = useDemo();
  const { t } = useLocale();

  return (
    <main className="px-4 lg:px-8 py-8 max-w-4xl mx-auto space-y-6">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <PageHeader
          title={getGreeting(profile.preferredName)}
          description={t.microcopy.noPressure}
        />
      </motion.div>

        <Card className="border-primary/20 bg-primary/5">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-medium">{t.pages.dailyCheckIn}</h2>
                <p className="text-sm text-muted-foreground mt-1">{t.pages.howArriving}</p>
              </div>
              <ButtonLink href="/check-in">
                {t.nav.checkIn} <ArrowRight className="h-4 w-4" />
              </ButtonLink>
            </div>
            <div className="flex flex-wrap gap-2 mt-4">
              {EMOTION_CHIPS.slice(0, 5).map((e) => (
                <span key={e.id} className={cn("rounded-full px-3 py-1 text-xs", e.color)}>
                  {t.emotions[e.id as keyof typeof t.emotions]}
                </span>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="border-lavender/30 bg-lavender/5 md:col-span-2">
          <CardHeader className="pb-2">
            <CardTitle className="text-base flex items-center gap-2">
              <Map className="h-4 w-4 text-primary" /> {t.mindMap.homeCardTitle}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-4">{t.mindMap.homeCardDesc}</p>
            <ButtonLink href="/mind-map" variant="outline" size="sm">{t.mindMap.homeCardButton}</ButtonLink>
          </CardContent>
        </Card>

        <div className="grid md:grid-cols-2 gap-4">
          {/* Suggested action */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-base">Today&apos;s suggested action</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                Would a two-minute reset help right now?
              </p>
              <ButtonLink href="/meditate/m1" variant="outline" size="sm">Try a 2-minute reset</ButtonLink>
            </CardContent>
          </Card>

          {/* Quick meditation */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <Flower2 className="h-4 w-4 text-primary" /> Quick meditation
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm font-medium">Sleep Wind-Down</p>
              <p className="text-xs text-muted-foreground mb-3">15 min · Anjali M.</p>
              <ButtonLink href="/meditate/m2" variant="outline" size="sm">Continue</ButtonLink>
            </CardContent>
          </Card>

          {/* Journal */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <BookOpen className="h-4 w-4 text-primary" /> Continue your journal
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-3 italic">
                &ldquo;What thought keeps returning?&rdquo;
              </p>
              <ButtonLink href="/journal" variant="outline" size="sm">Write</ButtonLink>
            </CardContent>
          </Card>

          {/* Mind Compass mini */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center gap-2">
                <Compass className="h-4 w-4 text-primary" /> Mind Compass
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-2">
                {DEMO_MIND_COMPASS[0].reflection.slice(0, 80)}...
              </p>
              <Badge variant="secondary">{DEMO_MIND_COMPASS[0].confidence} pattern</Badge>
              <ButtonLink href="/mind-compass" variant="outline" size="sm" className="mt-3">View compass</ButtonLink>
            </CardContent>
          </Card>
        </div>

        {/* Streak */}
        <Card className="border-border/50">
          <CardContent className="p-6 flex items-center gap-4">
            <div className="h-12 w-12 rounded-full bg-sage/20 flex items-center justify-center">
              <Flame className="h-5 w-5 text-sage-dark" />
            </div>
            <div>
              <p className="font-medium">7 days of noticing</p>
              <p className="text-sm text-muted-foreground">{t.microcopy.pauseProgress}</p>
            </div>
          </CardContent>
        </Card>
      </main>
  );
}
