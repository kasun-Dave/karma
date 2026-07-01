"use client";

import { type ReactNode } from "react";
import { cn } from "@/lib/utils";

export function PageShell({
  children,
  className,
  wide = false,
}: {
  children: ReactNode;
  className?: string;
  wide?: boolean;
}) {
  return (
    <div className="relative w-full">
      <div className="page-side-glow page-side-glow-left" aria-hidden />
      <div className="page-side-glow page-side-glow-right" aria-hidden />
      <div
        className={cn(
          "relative mx-auto w-full px-5 sm:px-8 lg:px-10 xl:px-14 2xl:px-16",
          wide ? "max-w-[1520px]" : "max-w-[1280px]",
          className
        )}
      >
        {children}
      </div>
    </div>
  );
}

export function FullBleedSection({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      className={cn(
        "relative left-1/2 right-1/2 -mx-[50vw] w-screen px-5 sm:px-8 lg:px-10 xl:px-14 2xl:px-16",
        className
      )}
    >
      <div className="mx-auto w-full max-w-[1520px]">{children}</div>
    </section>
  );
}
