"use client";

import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import {
  Activity,
  Brain,
  ChevronLeft,
  HeartHandshake,
  Shield,
  Sparkles,
  Stethoscope,
} from "lucide-react";
import { ButtonLink } from "@/components/ui/button-link";
import { CollapsibleSection } from "@/components/ui/collapsible-section";
import { TopicIcon } from "@/components/mind-map/topic-icon";
import { MindLensCheckin } from "@/components/mind-map/mind-lens-checkin";
import { MiniActivity } from "@/components/mind-map/mini-activity";
import { TopicExperiencePack } from "@/components/mind-map/topic-experience-pack";
import { PageShell } from "@/components/layout/page-shell";
import { BentoCard, BentoVisual } from "@/components/ui/bento";
import { cn } from "@/lib/utils";
import { formatTopicTitle, getTopicMeta } from "@/data/mind-map";
import { getTopicImage } from "@/data/site-images";
import type { MindMapTopicContent, TopicSlug } from "@/data/mind-map/types";
import { useLocale } from "@/components/providers/locale-provider";

export function TopicDetailView({
  content,
  related,
  slug,
}: {
  content: MindMapTopicContent;
  related: { slug: TopicSlug; title: string; color: string; icon: string }[];
  slug: TopicSlug;
}) {
  const { locale, t } = useLocale();
  const reduceMotion = useReducedMotion();
  const meta = getTopicMeta(slug);
  const displayTitle = formatTopicTitle(content.title, slug, locale);
  const topicImage = getTopicImage(slug);

  return (
    <PageShell wide className="py-6 md:py-10 pb-20">
      <div className="topic-detail-ambient pointer-events-none absolute inset-0 overflow-hidden -z-10" aria-hidden>
        <div className={cn("absolute -top-20 right-0 h-64 w-64 rounded-full blur-3xl opacity-30", meta && `bg-gradient-to-br ${meta.color}`)} />
        <div className="absolute bottom-1/3 -left-20 h-48 w-48 rounded-full bg-lavender/10 blur-3xl topic-detail-orb" />
      </div>

      <motion.div
        initial={reduceMotion ? false : { opacity: 0, x: -8 }}
        animate={{ opacity: 1, x: 0 }}
        className="mb-6"
      >
        <Link
          href="/home"
          className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          <ChevronLeft className="h-4 w-4" />
          {t.mindMap.backToMap}
        </Link>
      </motion.div>

      <motion.header
        initial={reduceMotion ? false : { opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55 }}
        className="grid lg:grid-cols-12 gap-4 md:gap-5 mb-8"
      >
        <BentoCard
          className={cn(
            "lg:col-span-7 relative p-6 md:p-10",
            meta && `bg-gradient-to-br ${meta.color}`
          )}
        >
          <div className="topic-detail-orb absolute -right-10 -top-10 h-40 w-40 rounded-full bg-primary/15 blur-3xl" aria-hidden />
          <div className="relative flex flex-col md:flex-row gap-6 items-start">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-background/60 border border-border/50 shadow-lg">
              {meta && <TopicIcon icon={meta.icon} className="h-8 w-8 text-primary" />}
            </div>
            <div className="space-y-3">
              <h1 className="font-display text-3xl md:text-4xl font-light tracking-tight">{displayTitle}</h1>
              <p className="text-base md:text-lg text-muted-foreground leading-relaxed max-w-2xl">
                {content.heroExplanation}
              </p>
            </div>
          </div>
        </BentoCard>

        <BentoCard className="lg:col-span-5 p-0 min-h-[280px] lg:min-h-full">
          <BentoVisual imageKey={topicImage} className="min-h-[280px] lg:min-h-[320px]" />
        </BentoCard>
      </motion.header>

      <div className="space-y-4">
        <CollapsibleSection
          id="feel-like"
          title={content.feelLikeHeading}
          icon={Sparkles}
          accent="lavender"
          defaultOpen
        >
          <div className="grid sm:grid-cols-2 gap-3 pt-4">
            {content.feelLike.map((item, i) => (
              <motion.div
                key={item}
                initial={reduceMotion ? false : { opacity: 0, scale: 0.97 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.04 }}
                className="rounded-xl border border-lavender/20 bg-background/50 p-4 text-sm leading-relaxed shadow-sm"
              >
                {item}
              </motion.div>
            ))}
          </div>
        </CollapsibleSection>

        <CollapsibleSection
          id="symptoms"
          title={content.symptomsHeading}
          subtitle={content.symptomsNote}
          icon={Stethoscope}
          accent="muted-blue"
        >
          <div className="grid md:grid-cols-2 gap-4 pt-4">
            {Object.values(content.symptomGroups).map((group, i) => (
              <motion.div
                key={group.label}
                initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className="rounded-xl border border-muted-blue/25 bg-background/40 p-4 shadow-md shadow-muted-blue/5"
              >
                <h3 className="font-display text-base font-medium text-muted-blue mb-3">{group.label}</h3>
                <ul className="text-sm text-muted-foreground space-y-2">
                  {group.items.map((item) => (
                    <li key={item} className="flex gap-2">
                      <span className="text-primary shrink-0">·</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </CollapsibleSection>

        <CollapsibleSection
          id="mind-lens"
          title={content.mindLens.title}
          subtitle={content.mindLens.disclaimer}
          icon={Brain}
          accent="sage"
        >
          <div className="pt-4">
            <MindLensCheckin mindLens={content.mindLens} progressLabel={t.mindMap.progressOf} />
          </div>
        </CollapsibleSection>

        <CollapsibleSection
          id="activity"
          title={t.mindMap.optionalActivity}
          subtitle={content.activity.title}
          icon={Activity}
          accent="sand"
        >
          <div className="pt-4">
            <MiniActivity
              type={content.activity.type}
              title={content.activity.title}
              instructions={content.activity.instructions}
              completeLabel={content.activity.completeLabel}
            />
          </div>
        </CollapsibleSection>

        <TopicExperiencePack pack={content.experiencePack!} />

        <CollapsibleSection
          id="support"
          title={content.supportHeading}
          icon={HeartHandshake}
          accent="lavender"
        >
          <ol className="pt-4 space-y-3">
            {content.supportPathway.map((step, i) => (
              <motion.li
                key={step}
                initial={reduceMotion ? false : { opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="flex gap-3 text-sm md:text-base"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-lavender/25 text-xs font-medium text-lavender-dark">
                  {i + 1}
                </span>
                <span className="pt-0.5 leading-relaxed">{step}</span>
              </motion.li>
            ))}
          </ol>
        </CollapsibleSection>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-2xl border border-sand/40 bg-gradient-to-br from-sand/10 to-lavender/5 p-6 shadow-xl shadow-sand/10"
        >
          <div className="flex items-center gap-2 mb-3">
            <Shield className="h-5 w-5 text-sand-dark" />
            <h2 className="font-display text-xl font-light">{content.urgentHeading}</h2>
          </div>
          <ul className="text-sm text-muted-foreground space-y-2 mb-5">
            {content.urgentSigns.map((s) => (
              <li key={s} className="flex gap-2">
                <span className="text-sand-dark">·</span>
                {s}
              </li>
            ))}
          </ul>
          <ButtonLink href="/crisis" variant="outline" className="border-sand/50">
            {content.urgentCta}
          </ButtonLink>
        </motion.div>

        {related.length > 0 && (
          <motion.section
            initial={reduceMotion ? false : { opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="pt-4"
          >
            <h2 className="font-display text-xl font-light mb-4">{content.relatedHeading}</h2>
            <div className="flex flex-wrap gap-2">
              {related.map((r) => (
                <Link
                  key={r.slug}
                  href={`/mind-map/${r.slug}`}
                  className={cn(
                    "inline-flex items-center gap-2 rounded-xl border border-border/60 bg-card/80 px-4 py-2.5 text-sm",
                    "hover:border-primary/40 hover:shadow-lg hover:-translate-y-0.5 transition-all",
                    `bg-gradient-to-br ${r.color}`
                  )}
                >
                  <TopicIcon icon={r.icon} className="h-4 w-4 text-primary" />
                  {formatTopicTitle(r.title, r.slug, locale)}
                </Link>
              ))}
            </div>
          </motion.section>
        )}
      </div>
    </PageShell>
  );
}
