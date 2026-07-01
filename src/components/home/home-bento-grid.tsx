"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Heart, Map, Shield, Sparkles } from "lucide-react";
import {
  BentoArrowLink,
  BentoCard,
  BentoCircleButton,
  BentoGlass,
  BentoOutlineText,
  BentoPill,
  BentoVisual,
} from "@/components/ui/bento";
import { ButtonLink } from "@/components/ui/button-link";
import { MentalHealthTopicGrid } from "@/components/home/mental-health-topic-grid";
import { useDemo } from "@/components/providers/demo-provider";
import { useLocale } from "@/components/providers/locale-provider";
import { formatTopicTitle } from "@/data/mind-map";
import type { TopicMeta, TopicSlug } from "@/data/mind-map/types";
import { getGreeting } from "@/lib/utils";

interface TopicItem extends TopicMeta {
  title: string;
  shortDescription: string;
}

export function HomeBentoGrid({ topics }: { topics: TopicItem[] }) {
  const { profile } = useDemo();
  const { locale, t } = useLocale();
  const reduceMotion = useReducedMotion();
  const featured = topics.slice(0, 3);
  const highlight = topics[3];

  return (
    <div className="space-y-4 md:space-y-5">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-5">
        <motion.div
          className="lg:col-span-4 flex flex-col"
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <BentoCard className="flex flex-1 flex-col justify-between p-6 md:p-8 lg:p-9">
            <div>
              <BentoPill icon={<Sparkles className="h-3 w-3 text-primary" />}>{t.home.heroTag}</BentoPill>
              <h1 className="mt-6 bento-display-title">
                {t.home.heroTitleLead}{" "}
                <BentoOutlineText>{t.home.heroTitleOutline}</BentoOutlineText>{" "}
                {t.home.heroTitleEnd}
              </h1>
              <p className="mt-5 text-sm md:text-base text-muted-foreground leading-relaxed max-w-md">
                {getGreeting(profile.preferredName)} — {t.mindMap.homeTopicsSubtitle}
              </p>
            </div>
            <div className="flex flex-wrap gap-3 mt-8">
              <ButtonLink href="/mind-map" className="rounded-full px-6 shadow-md shadow-primary/15">
                {t.mindMap.homeCardButton} <ArrowRight className="h-4 w-4" />
              </ButtonLink>
              <ButtonLink href="/check-in" variant="outline" className="rounded-full px-6 bg-background/60">
                {t.nav.checkIn}
              </ButtonLink>
            </div>
          </BentoCard>
        </motion.div>

        <motion.div
          className="lg:col-span-5"
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.05 }}
        >
          <BentoCard className="relative min-h-[360px] lg:min-h-[420px] p-0">
            <BentoVisual imageKey="elderJoy" imagePriority className="min-h-[360px] lg:min-h-[420px]">
              <BentoGlass className="absolute top-5 right-5 max-w-[220px] p-4 shadow-lg">
                <p className="text-2xl font-display text-primary">{t.home.statValue}</p>
                <p className="text-xs text-muted-foreground mt-1 leading-relaxed">{t.home.statLabel}</p>
              </BentoGlass>
              <div className="absolute bottom-5 left-5 right-5 flex flex-wrap gap-2">
                {featured.map((topic) => (
                  <Link
                    key={topic.slug}
                    href={`/mind-map/${topic.slug}`}
                    className="rounded-full border border-white/40 bg-white/50 backdrop-blur-md px-3 py-1.5 text-xs text-foreground/80 hover:bg-white/70 transition-colors dark:bg-black/20 dark:border-white/10"
                  >
                    {formatTopicTitle(topic.title, topic.slug as TopicSlug, locale)}
                  </Link>
                ))}
              </div>
            </BentoVisual>
          </BentoCard>
        </motion.div>

        <motion.div
          className="lg:col-span-3 flex flex-col gap-4 md:gap-5"
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <BentoCard className="flex-1 p-6 md:p-7 flex flex-col justify-between">
            <div>
              <p className="text-[11px] uppercase tracking-[0.22em] text-muted-foreground">{t.home.weeklyLabel}</p>
              <p className="mt-3 text-sm leading-relaxed text-foreground/90">{t.home.weeklyTitle}</p>
            </div>
            <ButtonLink href="/check-in" size="sm" variant="outline" className="rounded-full mt-6 w-fit bg-background/50">
              {t.nav.beginCheckIn}
            </ButtonLink>
          </BentoCard>

          <BentoCard className="p-6 md:p-7 flex items-center justify-between gap-4">
            <BentoCircleButton href="/mind-map" label={t.home.exploreCatalog} />
            <div className="min-w-0 flex-1">
              <p className="text-[11px] uppercase tracking-[0.22em] text-muted-foreground">{t.mindMap.viewAsMap}</p>
              <Link href="/mind-map" className="mt-2 inline-flex items-center gap-1 text-sm hover:text-primary transition-colors">
                <Map className="h-4 w-4" />
                {t.mindMap.pageTitle.split(".")[0]}
              </Link>
            </div>
          </BentoCard>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4 md:gap-5">
        <motion.div
          className="lg:col-span-4"
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <BentoCard className="p-0 min-h-[320px]">
            <BentoVisual imageKey="childLaugh" className="min-h-[320px]" overlay="light">
              <BentoGlass className="absolute bottom-5 left-5 right-5 p-4">
                <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">{t.nav.checkIn}</p>
                <p className="mt-2 text-sm leading-relaxed">{t.pages.howArriving}</p>
                <ButtonLink href="/check-in" size="sm" className="rounded-full mt-4">
                  {t.nav.checkIn}
                </ButtonLink>
              </BentoGlass>
            </BentoVisual>
          </BentoCard>
        </motion.div>

        <motion.div
          className="lg:col-span-4"
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.05 }}
        >
          <BentoCard className="p-0 min-h-[320px]">
            <BentoVisual imageKey="forestSmile" className="min-h-[320px]" overlay="light">
              {highlight && (
                <BentoGlass className="absolute top-4 left-4 right-4 p-4 max-w-[calc(100%-2rem)]">
                  <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">{t.home.featuredSubtitle}</p>
                  <Link
                    href={`/mind-map/${highlight.slug}`}
                    className="mt-2 block font-display text-lg hover:text-primary transition-colors"
                  >
                    {formatTopicTitle(highlight.title, highlight.slug as TopicSlug, locale)}
                  </Link>
                  <p className="text-xs text-muted-foreground mt-2 line-clamp-2">{highlight.shortDescription}</p>
                </BentoGlass>
              )}
              <BentoGlass className="absolute top-4 right-4 p-2.5 rounded-full">
                <Heart className="h-5 w-5 text-primary" />
              </BentoGlass>
            </BentoVisual>
          </BentoCard>
        </motion.div>

        <motion.div
          className="lg:col-span-4"
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
        >
          <BentoCard className="p-6 md:p-8 h-full flex flex-col">
            <p className="text-[11px] uppercase tracking-[0.22em] text-muted-foreground">{t.home.featuredTitle}</p>
            <h2 className="mt-4 font-display text-2xl md:text-3xl font-light leading-snug">{t.mindMap.homeTopicsTitle}</h2>
            <div className="mt-6 space-y-0 divide-y divide-border/50 flex-1">
              {featured.map((topic) => (
                <div key={topic.slug} className="py-4 first:pt-0 last:pb-0">
                  <BentoArrowLink href={`/mind-map/${topic.slug}`}>
                    {formatTopicTitle(topic.title, topic.slug as TopicSlug, locale)}
                  </BentoArrowLink>
                </div>
              ))}
            </div>
            <Link href="/mind-map" className="mt-6 text-sm text-primary hover:underline inline-flex items-center gap-1">
              {t.home.seeAllTopics} <ArrowRight className="h-4 w-4" />
            </Link>
          </BentoCard>
        </motion.div>
      </div>

      <BentoCard className="p-6 md:p-8">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mb-6">
          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-muted-foreground">{t.home.topicsSectionLabel}</p>
            <h2 className="font-display text-2xl md:text-3xl font-light mt-2">{t.mindMap.homeTopicsTitle}</h2>
          </div>
          <Link href="/mind-map" className="inline-flex items-center gap-1.5 text-sm text-primary hover:underline shrink-0">
            <Map className="h-4 w-4" />
            {t.mindMap.viewAsMap}
          </Link>
        </div>
        <MentalHealthTopicGrid topics={topics} variant="bento" />
      </BentoCard>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
        {(
          [
            { key: "coupleLaugh" as const, label: t.home.featuredSubtitle },
            { key: "glassesSmile" as const, label: t.nav.journal },
            { key: "cafeSriLanka" as const, label: t.nav.consult },
            { key: "beachJoy" as const, label: t.nav.meditate },
          ] as const
        ).map((item) => (
          <BentoCard key={item.key} className="p-0 min-h-[240px]">
            <BentoVisual imageKey={item.key} className="min-h-[240px]" overlay="light">
              <BentoGlass className="absolute bottom-4 left-4 right-4 p-3">
                <p className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">{item.label}</p>
              </BentoGlass>
            </BentoVisual>
          </BentoCard>
        ))}
      </div>

      <div className="grid sm:grid-cols-2 gap-4 md:gap-5">
        <BentoCard className="p-6 md:p-7 flex items-center justify-between gap-4 border-primary/20 bg-primary/5">
          <div>
            <h3 className="font-medium text-lg">{t.pages.dailyCheckIn}</h3>
            <p className="text-sm text-muted-foreground mt-1">{t.pages.howArriving}</p>
          </div>
          <ButtonLink href="/check-in" size="sm" className="rounded-full shrink-0">
            {t.nav.checkIn} <ArrowRight className="h-4 w-4" />
          </ButtonLink>
        </BentoCard>

        <BentoCard className="p-6 md:p-7 flex items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <Shield className="h-5 w-5 text-primary shrink-0 mt-0.5" />
            <div>
              <h3 className="font-medium text-lg">{t.nav.emergencySupport}</h3>
              <p className="text-sm text-muted-foreground mt-1">{t.microcopy.notMedicalAdvice}</p>
            </div>
          </div>
          <ButtonLink href="/crisis" variant="outline" size="sm" className="rounded-full shrink-0 bg-background/50">
            {t.nav.support}
          </ButtonLink>
        </BentoCard>
      </div>
    </div>
  );
}
