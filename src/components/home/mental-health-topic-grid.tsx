"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { TopicIcon } from "@/components/mind-map/topic-icon";
import { formatTopicTitle } from "@/data/mind-map";
import { useLocale } from "@/components/providers/locale-provider";
import type { TopicMeta, TopicSlug } from "@/data/mind-map/types";

interface TopicItem extends TopicMeta {
  title: string;
  shortDescription: string;
}

export function MentalHealthTopicGrid({
  topics,
  variant = "default",
}: {
  topics: TopicItem[];
  variant?: "default" | "bento";
}) {
  const { locale } = useLocale();
  const reduceMotion = useReducedMotion();

  return (
    <ul
      className={cn(
        "grid gap-3 md:gap-4",
        variant === "bento"
          ? "sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
          : "sm:grid-cols-2 lg:grid-cols-3"
      )}
    >
      {topics.map((topic, i) => (
        <motion.li
          key={topic.slug}
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.05, duration: 0.45, ease: "easeOut" }}
          className="topic-card-float"
          style={{ animationDelay: `${i * 0.35}s` }}
        >
          <Link
            href={`/mind-map/${topic.slug}`}
            className={cn(
              "topic-card-glow group relative flex items-start gap-3 overflow-hidden transition-all duration-500",
              "hover:border-primary/45 hover:shadow-2xl hover:-translate-y-0.5",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              variant === "bento"
                ? "bento-surface p-4 md:p-5"
                : "rounded-2xl border border-border/60 p-4 md:p-5 bg-card/80 backdrop-blur-md hover:-translate-y-1",
              `bg-gradient-to-br ${topic.color}`
            )}
          >
            <span
              className="topic-card-orb pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full bg-primary/20 blur-2xl"
              aria-hidden
            />
            <span
              className="topic-card-orb-reverse pointer-events-none absolute -bottom-8 -left-4 h-20 w-20 rounded-full bg-lavender/15 blur-2xl"
              aria-hidden
            />

            <div
              className={cn(
                "relative flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl",
                "bg-background/70 border border-border/50 shadow-lg",
                topic.glow
              )}
            >
              <TopicIcon icon={topic.icon} className="h-6 w-6 text-primary" />
            </div>

            <div className="relative min-w-0 flex-1">
              <p className={cn(
                "font-display leading-snug group-hover:text-primary transition-colors",
                variant === "bento" ? "text-base font-light" : "text-lg font-light"
              )}>
                {formatTopicTitle(topic.title, topic.slug as TopicSlug, locale)}
              </p>
              <p className="text-sm text-muted-foreground mt-1.5 line-clamp-2 leading-relaxed">
                {topic.shortDescription}
              </p>
            </div>

            <ChevronRight className="relative h-5 w-5 shrink-0 text-muted-foreground/40 group-hover:text-primary group-hover:translate-x-0.5 mt-1 transition-all" />
          </Link>
        </motion.li>
      ))}
    </ul>
  );
}
