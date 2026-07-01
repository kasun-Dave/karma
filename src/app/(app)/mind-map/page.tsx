"use client";

import { motion } from "framer-motion";
import { BentoPageLayout } from "@/components/layout/bento-page-layout";
import { ConstellationMap } from "@/components/mind-map/constellation-map";
import { useLocale } from "@/components/providers/locale-provider";
import { getAllTopicsForLocale } from "@/data/mind-map";

export default function MindMapPage() {
  const { locale, t } = useLocale();
  const topics = getAllTopicsForLocale(locale);

  return (
    <BentoPageLayout
      title={t.mindMap.pageTitle.split(".")[0]}
      titleEnd="."
      description={t.mindMap.pageSubtitle}
      heroImage="gardenPeace"
      glassStat={String(topics.length)}
      glassStatLabel={t.home.statLabel}
      exploreHref="/mind-map"
      sideText={t.mindMap.keyboardHint}
    >
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <ConstellationMap key={locale} topics={topics} keyboardHint={t.mindMap.keyboardHint} />
      </motion.div>
    </BentoPageLayout>
  );
}
