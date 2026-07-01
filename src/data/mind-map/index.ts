import type { Locale } from "@/lib/i18n";
import type { MindMapLocaleContent, MindMapTopicContent, TopicSlug } from "./types";
import { getTopicMeta, TOPIC_META } from "./meta";
import enTopics from "./locales/en";
import siTopics from "./locales/si";
import { getExperiencePack } from "./experience-packs";

const contentByLocale: Partial<Record<Locale, MindMapLocaleContent>> = {
  en: enTopics,
  si: siTopics,
};

export function getMindMapLocale(locale: Locale): Locale {
  return locale === "si" ? "si" : "en";
}

export function getTopicContent(locale: Locale, slug: string): MindMapTopicContent | null {
  const mapLocale = getMindMapLocale(locale);
  const topics = contentByLocale[mapLocale];
  if (!topics || !(slug in topics)) return null;
  const base = topics[slug as TopicSlug];
  return {
    ...base,
    experiencePack: getExperiencePack(slug as TopicSlug, locale),
  };
}

export function getAllTopicsForLocale(locale: Locale) {
  const mapLocale = getMindMapLocale(locale);
  const topics = contentByLocale[mapLocale] ?? enTopics;
  return TOPIC_META.map((meta) => ({
    ...meta,
    ...topics[meta.slug],
  }));
}

export function getTopicEnglishTitle(slug: string): string {
  if (!(slug in enTopics)) return slug;
  return enTopics[slug as TopicSlug].title;
}

export function formatTopicTitle(title: string, slug: string, locale: Locale): string {
  if (locale === "en") return title;
  return `${title} (${getTopicEnglishTitle(slug)})`;
}

export function isValidTopicSlug(slug: string): slug is TopicSlug {
  return TOPIC_META.some((t) => t.slug === slug);
}

export * from "./types";
export * from "./meta";
