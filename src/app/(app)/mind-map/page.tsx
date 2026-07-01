"use client";

import { motion } from "framer-motion";
import { PageHeader } from "@/components/layout/page-header";
import { ConstellationMap } from "@/components/mind-map/constellation-map";
import { useLocale } from "@/components/providers/locale-provider";
import { getAllTopicsForLocale } from "@/data/mind-map";

export default function MindMapPage() {
  const { locale, t } = useLocale();
  const topics = getAllTopicsForLocale(locale);

  return (
    <main className="px-4 lg:px-8 py-8 max-w-5xl mx-auto space-y-8">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <PageHeader title={t.mindMap.pageTitle} description={t.mindMap.pageSubtitle} />
      </motion.div>
      <ConstellationMap topics={topics} keyboardHint={t.mindMap.keyboardHint} />
    </main>
  );
}
