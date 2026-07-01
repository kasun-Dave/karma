"use client";

import { useState, type ReactNode } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ChevronDown, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface CollapsibleSectionProps {
  id: string;
  title: string;
  subtitle?: string;
  icon: LucideIcon;
  accent?: "primary" | "lavender" | "sage" | "sand" | "muted-blue";
  defaultOpen?: boolean;
  children: ReactNode;
}

const ACCENT: Record<
  NonNullable<CollapsibleSectionProps["accent"]>,
  { border: string; bg: string; icon: string; glow: string }
> = {
  primary: {
    border: "border-primary/30",
    bg: "bg-primary/5",
    icon: "text-primary bg-primary/15",
    glow: "shadow-primary/10",
  },
  lavender: {
    border: "border-lavender/35",
    bg: "bg-lavender/8",
    icon: "text-lavender-dark bg-lavender/20",
    glow: "shadow-lavender/15",
  },
  sage: {
    border: "border-sage/35",
    bg: "bg-sage/8",
    icon: "text-sage-dark bg-sage/20",
    glow: "shadow-sage/15",
  },
  sand: {
    border: "border-sand/40",
    bg: "bg-sand/8",
    icon: "text-sand-dark bg-sand/20",
    glow: "shadow-sand/15",
  },
  "muted-blue": {
    border: "border-muted-blue/35",
    bg: "bg-muted-blue/8",
    icon: "text-muted-blue bg-muted-blue/15",
    glow: "shadow-muted-blue/15",
  },
};

export function CollapsibleSection({
  id,
  title,
  subtitle,
  icon: Icon,
  accent = "primary",
  defaultOpen = false,
  children,
}: CollapsibleSectionProps) {
  const [open, setOpen] = useState(defaultOpen);
  const reduceMotion = useReducedMotion();
  const styles = ACCENT[accent];

  return (
    <motion.section
      id={id}
      initial={reduceMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={cn(
        "rounded-[28px] border overflow-hidden backdrop-blur-md transition-shadow duration-500",
        styles.border,
        styles.bg,
        open && `shadow-xl ${styles.glow}`
      )}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-controls={`${id}-panel`}
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-start gap-4 p-5 md:p-6 text-left hover:bg-foreground/[0.02] transition-colors"
      >
        <span
          className={cn(
            "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl",
            styles.icon
          )}
        >
          <Icon className="h-5 w-5" aria-hidden />
        </span>
        <span className="flex-1 min-w-0 pt-0.5">
          <span className="font-display text-xl font-light block">{title}</span>
          {subtitle && (
            <span className="text-sm text-muted-foreground mt-1 block leading-relaxed">
              {subtitle}
            </span>
          )}
        </span>
        <motion.span
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.25 }}
          className="shrink-0 mt-2 text-muted-foreground"
        >
          <ChevronDown className="h-5 w-5" />
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={`${id}-panel`}
            role="region"
            aria-labelledby={id}
            initial={reduceMotion ? false : { height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="px-5 md:px-6 pb-5 md:pb-6 pt-0 border-t border-border/40">
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
}
