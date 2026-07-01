"use client";

import { useCallback, useRef, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import { CONSTELLATION_LINKS } from "@/data/mind-map/meta";
import { TopicIcon } from "@/components/mind-map/topic-icon";
import type { TopicMeta } from "@/data/mind-map/types";

interface TopicNode extends TopicMeta {
  title: string;
  shortDescription: string;
}

export function ConstellationMap({
  topics,
  keyboardHint,
}: {
  topics: TopicNode[];
  keyboardHint: string;
}) {
  const reduceMotion = useReducedMotion();
  const [focused, setFocused] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const pos = (slug: string) => topics.find((t) => t.slug === slug);

  const onKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === "ArrowDown") {
        e.preventDefault();
        setFocused((f) => (f + 1) % topics.length);
      } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
        e.preventDefault();
        setFocused((f) => (f - 1 + topics.length) % topics.length);
      }
    },
    [topics.length]
  );

  return (
    <div
      ref={containerRef}
      className="relative w-full aspect-[4/3] md:aspect-[16/10] max-h-[min(70vh,560px)] mx-auto"
      role="list"
      aria-label="Mental wellbeing topic map"
      onKeyDown={onKeyDown}
    >
      <p className="sr-only">{keyboardHint}</p>

      <svg className="absolute inset-0 w-full h-full pointer-events-none" aria-hidden>
        {CONSTELLATION_LINKS.map(([a, b]) => {
          const n1 = pos(a);
          const n2 = pos(b);
          if (!n1 || !n2) return null;
          return (
            <motion.line
              key={`${a}-${b}`}
              x1={`${n1.x}%`}
              y1={`${n1.y}%`}
              x2={`${n2.x}%`}
              y2={`${n2.y}%`}
              stroke="currentColor"
              strokeOpacity={0.12}
              strokeWidth={1}
              initial={reduceMotion ? false : { pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 1.2, delay: 0.2 }}
            />
          );
        })}
      </svg>

      {topics.map((topic, i) => (
        <motion.div
          key={topic.slug}
          role="listitem"
          className="absolute -translate-x-1/2 -translate-y-1/2"
          style={{ left: `${topic.x}%`, top: `${topic.y}%` }}
          initial={reduceMotion ? false : { opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: i * 0.05, duration: 0.4 }}
        >
          <Link
            href={`/mind-map/${topic.slug}`}
            onFocus={() => setFocused(i)}
            className={cn(
              "group block w-[min(42vw,160px)] md:w-40 rounded-2xl border border-border/60 bg-card/85 backdrop-blur-md p-3 shadow-sm transition-all",
              "hover:border-primary/40 hover:shadow-lg hover:shadow-primary/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              focused === i && "ring-2 ring-primary/30 border-primary/40",
              `bg-gradient-to-br ${topic.color}`
            )}
            aria-label={`${topic.title}: ${topic.shortDescription}`}
          >
            <motion.div
              className={cn(!reduceMotion && "animate-float")}
              style={reduceMotion ? undefined : { animationDelay: `${i * 0.4}s`, animationDuration: `${4.5 + i * 0.3}s` }}
            >
              <TopicIcon icon={topic.icon} className="h-5 w-5 text-primary mb-2" />
              <p className="text-sm font-medium leading-snug line-clamp-2">{topic.title}</p>
              <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{topic.shortDescription}</p>
            </motion.div>
          </Link>
        </motion.div>
      ))}
    </div>
  );
}
