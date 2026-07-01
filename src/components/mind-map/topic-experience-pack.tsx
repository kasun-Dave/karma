"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  BookOpen,
  ChevronDown,
  ExternalLink,
  Play,
  Quote,
  Sparkles,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { ExperiencePack, RealStory, StoryCategory } from "@/data/mind-map/types";

function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden fill="currentColor">
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.27 6.27 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.76a4.85 4.85 0 0 1-1.01-.07z" />
    </svg>
  );
}

function StoryCard({ story, index }: { story: RealStory; index: number }) {
  const [open, setOpen] = useState(false);
  const reduceMotion = useReducedMotion();

  return (
    <motion.article
      initial={reduceMotion ? false : { opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.06 }}
      className={cn(
        "rounded-xl border border-border/50 bg-background/50 overflow-hidden",
        "shadow-md shadow-black/5 hover:shadow-lg hover:shadow-primary/5 transition-shadow duration-500"
      )}
    >
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="w-full text-left p-4 md:p-5 hover:bg-foreground/[0.02] transition-colors"
        aria-expanded={open}
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs text-primary/80 font-medium mb-1">{story.person}</p>
            <h4 className="font-display text-lg font-light">{story.title}</h4>
            {!open && (
              <p className="text-sm text-muted-foreground mt-2 line-clamp-2 leading-relaxed">
                {story.summary}
              </p>
            )}
          </div>
          <motion.span animate={{ rotate: open ? 180 : 0 }} className="text-muted-foreground shrink-0 mt-1">
            <ChevronDown className="h-4 w-4" />
          </motion.span>
        </div>
      </button>
      {open && (
        <motion.div
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          className="px-4 md:px-5 pb-4 md:pb-5 border-t border-border/40"
        >
          <p className="text-sm md:text-base leading-relaxed text-muted-foreground pt-4">{story.body}</p>
        </motion.div>
      )}
    </motion.article>
  );
}

function CategoryBlock({ category, index }: { category: StoryCategory; index: number }) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, x: -12 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08 }}
      className="space-y-3"
    >
      <h3 className="font-display text-base font-medium text-lavender-dark flex items-center gap-2">
        <span className="h-2 w-2 rounded-full bg-lavender/60" />
        {category.label}
      </h3>
      <div className="space-y-3 pl-4 border-l-2 border-lavender/25">
        {category.stories.map((story, i) => (
          <StoryCard key={story.id} story={story} index={i} />
        ))}
      </div>
    </motion.div>
  );
}

function MediaCard({
  title,
  url,
  creator,
  duration,
  platform,
}: {
  title: string;
  url: string;
  creator?: string;
  duration?: string;
  platform: "youtube" | "tiktok";
}) {
  return (
    <Link
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "group flex items-start gap-3 rounded-xl border p-4 transition-all duration-300",
        "hover:-translate-y-0.5 hover:shadow-lg",
        platform === "youtube"
          ? "border-red-500/25 bg-red-500/5 hover:shadow-red-500/10"
          : "border-foreground/15 bg-foreground/5 hover:shadow-foreground/10"
      )}
    >
      <span
        className={cn(
          "flex h-10 w-10 shrink-0 items-center justify-center rounded-lg",
          platform === "youtube" ? "bg-red-500/15 text-red-500" : "bg-foreground/10"
        )}
      >
        {platform === "youtube" ? (
          <Play className="h-5 w-5" />
        ) : (
          <TikTokIcon className="h-5 w-5" />
        )}
      </span>
      <span className="min-w-0 flex-1">
        <span className="text-sm font-medium group-hover:text-primary transition-colors line-clamp-2">
          {title}
        </span>
        <span className="text-xs text-muted-foreground mt-1 block">
          {creator}
          {duration ? ` · ${duration}` : ""}
        </span>
      </span>
      <ExternalLink className="h-4 w-4 shrink-0 text-muted-foreground/50 group-hover:text-primary" />
    </Link>
  );
}

export function TopicExperiencePack({ pack }: { pack: ExperiencePack }) {
  const reduceMotion = useReducedMotion();

  return (
    <div className="space-y-8">
      <motion.section
        initial={reduceMotion ? false : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="relative rounded-2xl border border-lavender/30 bg-gradient-to-br from-lavender/10 to-primary/5 p-5 md:p-7 overflow-hidden shadow-xl shadow-lavender/10"
      >
        <div className="topic-detail-orb absolute -right-8 top-0 h-32 w-32 rounded-full bg-lavender/20 blur-3xl" aria-hidden />
        <div className="relative flex items-center gap-3 mb-2">
          <BookOpen className="h-5 w-5 text-lavender-dark" />
          <h2 className="font-display text-2xl font-light">{pack.storiesHeading}</h2>
        </div>
        <p className="relative text-xs text-muted-foreground mb-6 italic">{pack.storiesDisclaimer}</p>
        <div className="relative space-y-6">
          {pack.categories.map((cat, i) => (
            <CategoryBlock key={cat.id} category={cat} index={i} />
          ))}
        </div>
      </motion.section>

      <motion.section
        initial={reduceMotion ? false : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="rounded-2xl border border-red-500/20 bg-card/60 p-5 md:p-7 shadow-lg"
      >
        <h2 className="font-display text-xl font-light mb-5 flex items-center gap-2">
          <Play className="h-5 w-5 text-red-500" />
          {pack.mediaHeading}
        </h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div>
            <p className="text-xs uppercase tracking-wider text-muted-foreground mb-3">{pack.youtubeLabel}</p>
            <div className="space-y-3">
              {pack.youtube.map((item) => (
                <MediaCard key={item.id} {...item} platform="youtube" />
              ))}
            </div>
          </div>
          <div>
            <p className="text-xs uppercase tracking-wider text-muted-foreground mb-3">{pack.tiktokLabel}</p>
            <div className="space-y-3">
              {pack.tiktok.map((item) => (
                <MediaCard key={item.id} {...item} platform="tiktok" />
              ))}
            </div>
          </div>
        </div>
      </motion.section>

      <motion.section
        initial={reduceMotion ? false : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="rounded-2xl border border-sand/35 bg-gradient-to-br from-sand/10 to-lavender/5 p-5 md:p-7 shadow-xl shadow-sand/10"
      >
        <h2 className="font-display text-xl font-light mb-5 flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-sand-dark" />
          {pack.motivationHeading}
        </h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {pack.motivations.map((m, i) => (
            <motion.blockquote
              key={m.id}
              initial={reduceMotion ? false : { opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="relative rounded-xl border border-sand/30 bg-background/40 p-4 shadow-md"
            >
              <Quote className="h-4 w-4 text-sand-dark/50 mb-2" aria-hidden />
              <p className="text-sm md:text-base leading-relaxed font-display font-light italic">
                &ldquo;{m.text}&rdquo;
              </p>
              {m.author && (
                <footer className="text-xs text-muted-foreground mt-3">— {m.author}</footer>
              )}
            </motion.blockquote>
          ))}
        </div>
      </motion.section>
    </div>
  );
}
