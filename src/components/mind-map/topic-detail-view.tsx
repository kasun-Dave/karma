"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { Shield } from "lucide-react";
import { PageHeader } from "@/components/layout/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { ButtonLink } from "@/components/ui/button-link";
import { TopicIcon } from "@/components/mind-map/topic-icon";
import { MindLensCheckin } from "@/components/mind-map/mind-lens-checkin";
import { MiniActivity } from "@/components/mind-map/mini-activity";
import { ConstellationMap } from "@/components/mind-map/constellation-map";
import { cn } from "@/lib/utils";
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
  const { t } = useLocale();
  const reduceMotion = useReducedMotion();

  return (
    <main className="px-4 lg:px-8 py-8 max-w-3xl mx-auto space-y-10">
      <PageHeader title={content.title} backHref="/mind-map" backLabel={t.mindMap.backToMap} />

      {/* Hero */}
      <motion.section
        initial={reduceMotion ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className={cn("rounded-2xl border border-border/60 bg-card/80 backdrop-blur-md p-6 md:p-8")}
      >
        <div className="flex gap-4 items-start">
          <div className="h-14 w-14 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0">
            <TopicVisual slug={slug} />
          </div>
          <div>
            <p className="text-lg leading-relaxed">{content.heroExplanation}</p>
          </div>
        </div>
      </motion.section>

      {/* Feel like */}
      <section aria-labelledby="feel-like">
        <h2 id="feel-like" className="font-display text-xl mb-4">{content.feelLikeHeading}</h2>
        <div className="grid sm:grid-cols-2 gap-3">
          {content.feelLike.map((item, i) => (
            <motion.div
              key={item}
              initial={reduceMotion ? false : { opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
            >
              <Card className="h-full border-border/50">
                <CardContent className="p-4 text-sm">{item}</CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Symptoms */}
      <section aria-labelledby="symptoms">
        <h2 id="symptoms" className="font-display text-xl mb-2">{content.symptomsHeading}</h2>
        <p className="text-sm text-muted-foreground mb-4">{content.symptomsNote}</p>
        <div className="grid md:grid-cols-2 gap-4">
          {Object.values(content.symptomGroups).map((group) => (
            <Card key={group.label}>
              <CardContent className="p-4">
                <h3 className="text-sm font-medium mb-2">{group.label}</h3>
                <ul className="text-sm text-muted-foreground space-y-1">
                  {group.items.map((item) => (
                    <li key={item}>· {item}</li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Mind Lens */}
      <section aria-labelledby="mind-lens">
        <MindLensCheckin mindLens={content.mindLens} progressLabel={t.mindMap.progressOf} />
      </section>

      {/* Mini activity */}
      <section aria-labelledby="activity">
        <h2 id="activity" className="font-display text-xl mb-4">{t.mindMap.optionalActivity}</h2>
        <MiniActivity
          type={content.activity.type}
          title={content.activity.title}
          instructions={content.activity.instructions}
          completeLabel={content.activity.completeLabel}
        />
      </section>

      {/* Story */}
      <section aria-labelledby="story">
        <h2 id="story" className="font-display text-xl mb-2">{t.mindMap.humanStory}</h2>
        <p className="text-xs text-muted-foreground mb-4 italic">{content.story.label}</p>
        <Card>
          <CardContent className="p-6 space-y-4 text-sm leading-relaxed">
            {content.story.paragraphs.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </CardContent>
        </Card>
      </section>

      {/* Support pathway */}
      <section aria-labelledby="support">
        <h2 id="support" className="font-display text-xl mb-4">{content.supportHeading}</h2>
        <div className="relative pl-4 border-l-2 border-primary/30 space-y-3">
          {content.supportPathway.map((step, i) => (
            <div key={step} className="relative text-sm">
              <span className="absolute -left-[1.35rem] top-1 h-2 w-2 rounded-full bg-primary/60" />
              {step}
            </div>
          ))}
        </div>
      </section>

      {/* Urgent support */}
      <Card className="border-sand/40 bg-sand/5">
        <CardContent className="p-6 space-y-4">
          <div className="flex items-center gap-2">
            <Shield className="h-5 w-5 text-sand-dark" />
            <h2 className="font-medium">{content.urgentHeading}</h2>
          </div>
          <ul className="text-sm text-muted-foreground space-y-1">
            {content.urgentSigns.map((s) => (
              <li key={s}>· {s}</li>
            ))}
          </ul>
          <ButtonLink href="/crisis" variant="outline" className="w-full sm:w-auto">
            {content.urgentCta}
          </ButtonLink>
        </CardContent>
      </Card>

      {/* Related */}
      {related.length > 0 && (
        <section aria-labelledby="related">
          <h2 id="related" className="font-display text-xl mb-4">{content.relatedHeading}</h2>
          <div className="flex flex-wrap gap-2">
            {related.map((r) => (
              <Link
                key={r.slug}
                href={`/mind-map/${r.slug}`}
                className={cn(
                  "inline-flex items-center gap-2 rounded-xl border border-border/60 bg-card/80 px-4 py-2 text-sm",
                  "hover:border-primary/40 transition-colors"
                )}
              >
                <TopicIcon icon={r.icon} className="h-4 w-4 text-primary" />
                {r.title}
              </Link>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}

function TopicVisual({ slug }: { slug: TopicSlug }) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.svg
      viewBox="0 0 48 48"
      className="h-8 w-8 text-primary"
      aria-hidden
      animate={reduceMotion ? undefined : { rotate: [0, 5, -5, 0] }}
      transition={{ duration: 8, repeat: Infinity }}
    >
      <circle cx="24" cy="24" r="18" fill="currentColor" opacity="0.15" />
      <circle cx="24" cy="20" r="6" fill="currentColor" opacity="0.35" />
      <path d="M12 36 Q24 28 36 36" stroke="currentColor" strokeWidth="2" fill="none" opacity="0.5" />
    </motion.svg>
  );
}

export { ConstellationMap };
