"use client";

import { PageShell } from "@/components/layout/page-shell";
import { HomeBentoGrid } from "@/components/home/home-bento-grid";
import { useLocale } from "@/components/providers/locale-provider";
import { getAllTopicsForLocale } from "@/data/mind-map";

export default function HomePage() {
  const { locale } = useLocale();
  const topics = getAllTopicsForLocale(locale);

  return (
    <PageShell wide className="py-5 md:py-8 pb-16">
      <HomeBentoGrid topics={topics} />
    </PageShell>
  );
}
