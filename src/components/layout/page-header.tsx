"use client";

import { AlertTriangle } from "lucide-react";
import { BackButton } from "@/components/layout/back-button";

export function PageHeader({
  title,
  description,
  showBack,
  backHref,
  backLabel = "Back",
}: {
  title: string;
  description?: string;
  showBack?: boolean;
  backHref?: string;
  backLabel?: string;
}) {
  return (
    <header className="mb-6">
      {(showBack || backHref) && (
        <BackButton href={backHref} label={backLabel} />
      )}
      <h1 className="font-display text-2xl md:text-3xl">{title}</h1>
      {description && (
        <p className="text-muted-foreground text-sm mt-1">{description}</p>
      )}
    </header>
  );
}

export function SafetyBanner() {
  return (
    <div className="flex items-start gap-3 rounded-xl border border-sand/30 bg-sand/10 p-4 text-sm">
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
