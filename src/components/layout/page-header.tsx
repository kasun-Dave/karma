"use client";

import { AlertTriangle } from "lucide-react";
import { BackButton } from "@/components/layout/back-button";
import { BentoPill } from "@/components/ui/bento";
import { cn } from "@/lib/utils";

export function PageHeader({
  title,
  description,
  showBack,
  backHref,
  backLabel = "Back",
  tag,
  className,
}: {
  title: string;
  description?: string;
  showBack?: boolean;
  backHref?: string;
  backLabel?: string;
  tag?: string;
  className?: string;
}) {
  return (
    <header className={cn("mb-6 md:mb-8", className)}>
      {(showBack || backHref) && (
        <BackButton href={backHref} label={backLabel} />
      )}
      {tag && <BentoPill className="mb-4">{tag}</BentoPill>}
      <h1 className="font-display text-2xl md:text-3xl lg:text-4xl font-light leading-tight">{title}</h1>
      {description && (
        <p className="text-muted-foreground text-sm md:text-base mt-3 max-w-2xl leading-relaxed">{description}</p>
      )}
    </header>
  );
}

export function SafetyBanner() {
  return (
    <div className="bento-surface flex items-start gap-3 p-4 md:p-5 text-sm border-sand/30 bg-sand/8">
      <AlertTriangle className="h-4 w-4 text-sand-dark shrink-0 mt-0.5" />
      <p className="text-muted-foreground">
        WAY offers reflections based on what you choose to share. It cannot diagnose or replace professional care.{" "}
        <span className="text-foreground">This is not medical advice.</span>
      </p>
    </div>
  );
}

export function EmptyState({
  title,
  description,
  action,
}: {
  title: string;
  description: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col items-center justify-center text-center py-16 px-4">
      <h3 className="text-lg font-medium mb-2">{title}</h3>
      <p className="text-sm text-muted-foreground max-w-sm mb-6">{description}</p>
      {action}
    </div>
  );
}

export function LoadingState({ message = "Loading..." }: { message?: string }) {
  return (
    <div className="flex items-center justify-center py-16">
      <div className="flex flex-col items-center gap-3">
        <div className="h-8 w-8 rounded-full border-2 border-primary border-t-transparent animate-spin" />
        <p className="text-sm text-muted-foreground">{message}</p>
      </div>
    </div>
  );
}
