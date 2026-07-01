"use client";

import Link from "next/link";
import { type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { PageShell } from "@/components/layout/page-shell";
import { BackButton } from "@/components/layout/back-button";
import {
  BentoCard,
  BentoCircleButton,
  BentoGlass,
  BentoOutlineText,
  BentoPill,
  BentoVisual,
} from "@/components/ui/bento";
import { ButtonLink } from "@/components/ui/button-link";
import { getSiteImage, type SiteImageKey } from "@/data/site-images";
import { useLocale } from "@/components/providers/locale-provider";

export function BentoPageLayout({
  tag,
  title,
  titleOutline,
  titleEnd,
  description,
  heroImage,
  sideLabel,
  sideText,
  sideHref,
  sideLinkLabel,
  exploreHref,
  exploreLabel,
  glassStat,
  glassStatLabel,
  backHref,
  backLabel,
  children,
  footer,
}: {
  tag?: string;
  title: string;
  titleOutline?: string;
  titleEnd?: string;
  description?: string;
  heroImage: SiteImageKey;
  sideLabel?: string;
  sideText?: string;
  sideHref?: string;
  sideLinkLabel?: string;
  exploreHref?: string;
  exploreLabel?: string;
  glassStat?: string;
  glassStatLabel?: string;
  backHref?: string;
  backLabel?: string;
  children: ReactNode;
  footer?: ReactNode;
}) {
  const { t } = useLocale();
  const reduceMotion = useReducedMotion();
  const resolvedTag = tag ?? t.home.heroTag;
  const resolvedExplore = exploreLabel ?? t.home.exploreCatalog;
  const resolvedExploreHref = exploreHref ?? "/mind-map";

  return (
    <PageShell wide className="py-5 md:py-8 pb-16 space-y-4 md:space-y-5">
      {backHref && (
        <BackButton href={backHref} label={backLabel ?? "Back"} />
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-5">
        <motion.div
          className="lg:col-span-4"
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <BentoCard className="h-full p-6 md:p-8 lg:p-9 flex flex-col justify-between min-h-[320px]">
            <div>
              <BentoPill icon={<Sparkles className="h-3 w-3 text-primary" />}>{resolvedTag}</BentoPill>
              <h1 className="mt-5 bento-display-title">
                {title}{" "}
                {titleOutline && <BentoOutlineText>{titleOutline}</BentoOutlineText>}{" "}
                {titleEnd}
              </h1>
              {description && (
                <p className="mt-4 text-sm md:text-base text-muted-foreground leading-relaxed">{description}</p>
              )}
            </div>
            {sideHref && sideLinkLabel && (
              <ButtonLink href={sideHref} variant="outline" className="rounded-full mt-6 w-fit bg-background/50">
                {sideLinkLabel} <ArrowRight className="h-4 w-4" />
              </ButtonLink>
            )}
          </BentoCard>
        </motion.div>

        <motion.div
          className="lg:col-span-5"
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
        >
          <BentoCard className="p-0 min-h-[320px] lg:min-h-[400px]">
            <BentoVisual
              imageKey={heroImage}
              imagePriority
              className="min-h-[320px] lg:min-h-[400px]"
            >
              {(glassStat || glassStatLabel) && (
                <BentoGlass className="absolute top-5 right-5 max-w-[220px] p-4 shadow-lg">
                  {glassStat && <p className="text-2xl font-display text-primary">{glassStat}</p>}
                  {glassStatLabel && (
                    <p className="text-xs text-muted-foreground mt-1 leading-relaxed">{glassStatLabel}</p>
                  )}
                </BentoGlass>
              )}
              <BentoGlass className="absolute bottom-5 left-5 rounded-full px-3 py-1.5 text-[10px] uppercase tracking-widest">
                {getSiteImage(heroImage).alt.split(" ").slice(0, 3).join(" ")}…
              </BentoGlass>
            </BentoVisual>
          </BentoCard>
        </motion.div>

        <motion.div
          className="lg:col-span-3 flex flex-col gap-4 md:gap-5"
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <BentoCard className="flex-1 p-6 md:p-7 flex flex-col justify-between">
            <div>
              <p className="text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
                {sideLabel ?? t.home.weeklyLabel}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-foreground/90">
                {sideText ?? t.home.weeklyTitle}
              </p>
            </div>
            <ButtonLink href="/check-in" size="sm" variant="outline" className="rounded-full mt-6 w-fit bg-background/50">
              {t.nav.beginCheckIn}
            </ButtonLink>
          </BentoCard>

          <BentoCard className="p-6 md:p-7 flex items-center justify-between gap-4">
            <BentoCircleButton href={resolvedExploreHref} label={resolvedExplore} />
            <div className="min-w-0 flex-1">
              <p className="text-[11px] uppercase tracking-[0.22em] text-muted-foreground">{t.mindMap.viewAsMap}</p>
              <Link href={resolvedExploreHref} className="mt-2 inline-flex items-center gap-1 text-sm hover:text-primary transition-colors">
                {t.mindMap.homeCardButton}
              </Link>
            </div>
          </BentoCard>
        </motion.div>
      </div>

      <BentoCard className="p-6 md:p-8">{children}</BentoCard>

      {footer}
    </PageShell>
  );
}
