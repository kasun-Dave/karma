"use client";

import { HeroGraphic } from "@/components/graphics/hero-graphic";
import { useLocale } from "@/components/providers/locale-provider";

export function SiteBackground() {
  const { t } = useLocale();

  return (
    <div
      className="fixed inset-0 -z-10 overflow-hidden pointer-events-none select-none"
      aria-hidden
    >
      <div className="absolute inset-0 gradient-site" />

      <div className="absolute -top-[20%] -left-[10%] h-[55vw] w-[55vw] animate-bg-orb-a">
        <div className="h-full w-full rounded-full bg-primary/18 blur-3xl" />
      </div>
      <div className="absolute -bottom-[15%] -right-[8%] h-[45vw] w-[45vw] animate-bg-orb-b">
        <div className="h-full w-full rounded-full bg-lavender/20 blur-3xl" />
      </div>
      <div className="absolute top-[35%] right-[10%] h-[28vw] w-[28vw] animate-bg-orb-c">
        <div className="h-full w-full rounded-full bg-sage/16 blur-3xl" />
      </div>

      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-full max-w-2xl px-6 opacity-[0.1] dark:opacity-[0.12] animate-bg-watermark-float">
          <HeroGraphic className="max-h-[min(70vh,520px)] animate-none" />
        </div>
      </div>

      <p className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-display text-[clamp(6rem,22vw,16rem)] tracking-[0.35em] uppercase text-foreground/[0.05] dark:text-foreground/[0.07] animate-bg-brand-pulse">
        {t.brand.name}
      </p>
    </div>
  );
}
