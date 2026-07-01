"use client";

import { motion } from "framer-motion";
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

      <motion.div
        className="absolute -top-[20%] -left-[10%] h-[55vw] w-[55vw] rounded-full bg-primary/12 blur-3xl"
        animate={{ x: [0, 40, 0], y: [0, -30, 0], scale: [1, 1.08, 1] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute -bottom-[15%] -right-[8%] h-[45vw] w-[45vw] rounded-full bg-lavender/14 blur-3xl"
        animate={{ x: [0, -35, 0], y: [0, 25, 0], scale: [1, 0.92, 1] }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute top-[35%] right-[10%] h-[28vw] w-[28vw] rounded-full bg-sage/10 blur-3xl"
        animate={{ x: [0, 20, 0], y: [0, 20, 0], opacity: [0.5, 0.8, 0.5] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="absolute inset-0 flex items-center justify-center">
        <motion.div
          className="w-full max-w-2xl px-6 opacity-[0.07] dark:opacity-[0.09]"
          animate={{ y: [0, -12, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        >
          <HeroGraphic className="max-h-[min(70vh,520px)]" />
        </motion.div>
      </div>

      <motion.p
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-display text-[clamp(6rem,22vw,16rem)] tracking-[0.35em] uppercase text-foreground/[0.035] dark:text-foreground/[0.05]"
        animate={{ opacity: [0.03, 0.06, 0.03] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      >
        {t.brand.name}
      </motion.p>
    </div>
  );
}
