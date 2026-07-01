"use client";

import { useParams } from "next/navigation";
import { TopicDetailView } from "@/components/mind-map/topic-detail-view";
import { useLocale } from "@/components/providers/locale-provider";
import { getTopicContent, getTopicMeta, isValidTopicSlug } from "@/data/mind-map";
import { PageHeader } from "@/components/layout/page-header";
import { ButtonLink } from "@/components/ui/button-link";

export default function MindMapTopicPage() {
  const params = useParams();
  const slug = params.topic as string;
  const { locale, t } = useLocale();

  if (!isValidTopicSlug(slug)) {
    return (
      <main className="px-4 py-16 text-center max-w-md mx-auto">
        <PageHeader title={t.mindMap.notFound} backHref="/mind-map" />
        <ButtonLink href="/mind-map" className="mt-4">{t.mindMap.backToMap}</ButtonLink>
      </main>
    );
  }

  const content = getTopicContent(locale, slug);
  const meta = getTopicMeta(slug);
  if (!content || !meta) return null;

  const related = meta.related
    .map((s) => {
      const m = getTopicMeta(s);
      const c = getTopicContent(locale, s);
      if (!m || !c) return null;
      return { slug: s, title: c.title, color: m.color, icon: m.icon };
    })
    .filter(Boolean) as { slug: typeof meta.related[number]; title: string; color: string; icon: string }[];

  return <TopicDetailView content={content} related={related} slug={slug} />;
}
