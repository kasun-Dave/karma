"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";
import { useLocale } from "@/components/providers/locale-provider";

type BrandLogoProps = {
  href?: string;
  size?: "sm" | "md" | "lg";
  variant?: "default" | "hero";
  className?: string;
  onClick?: () => void;
};

export function BrandLogo({
  href = "/",
  size = "md",
  variant = "default",
  className,
  onClick,
}: BrandLogoProps) {
  const { t } = useLocale();

  return (
    <Link
      href={href}
      onClick={onClick}
      className={cn(
        "font-display tracking-[0.2em] uppercase shrink-0 transition-opacity hover:opacity-80",
        size === "sm" && "text-lg",
        size === "md" && "text-xl",
        size === "lg" && "text-2xl tracking-widest",
        variant === "default" && "text-foreground",
        variant === "hero" && "text-hero-fg",
        className
      )}
    >
      {t.brand.name}
    </Link>
  );
}
