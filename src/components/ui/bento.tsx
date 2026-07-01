"use client";

import Link from "next/link";
import Image from "next/image";
import { type ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { getSiteImage, type SiteImageKey } from "@/data/site-images";

export function BentoCard({
  children,
  className,
  as: Tag = "div",
  ...props
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "article" | "section";
} & React.HTMLAttributes<HTMLElement>) {
  return (
    <Tag className={cn("bento-surface overflow-hidden", className)} {...props}>
      {children}
    </Tag>
  );
}

export function BentoGlass({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={cn("bento-glass", className)}>{children}</div>;
}

export function BentoPill({
  children,
  className,
  icon,
}: {
  children: ReactNode;
  className?: string;
  icon?: ReactNode;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border border-border/50 bg-background/70 px-3 py-1.5 text-[11px] uppercase tracking-[0.18em] text-muted-foreground",
        className
      )}
    >
      {icon}
      {children}
    </span>
  );
}

export function BentoOutlineText({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return <span className={cn("bento-outline-text", className)}>{children}</span>;
}

export function BentoArrowLink({
  href,
  children,
  className,
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "group inline-flex items-center gap-3 text-sm text-foreground/80 hover:text-primary transition-colors",
        className
      )}
    >
      <span className="flex-1">{children}</span>
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border/60 bg-background/60 group-hover:border-primary/40 group-hover:bg-primary/10 transition-colors">
        <ArrowUpRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
      </span>
    </Link>
  );
}

export function BentoCircleButton({
  href,
  label,
  className,
}: {
  href: string;
  label: string;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "group relative flex h-28 w-28 items-center justify-center rounded-full border border-border/50 bg-card/80 backdrop-blur-sm shadow-lg hover:border-primary/40 hover:shadow-xl transition-all",
        className
      )}
      aria-label={label}
    >
      <span className="absolute inset-2 rounded-full border border-dashed border-border/40 group-hover:border-primary/30 transition-colors" />
      <span className="text-center text-[10px] uppercase tracking-[0.2em] leading-tight px-3 text-muted-foreground group-hover:text-primary transition-colors">
        {label}
      </span>
      <ArrowUpRight className="absolute bottom-5 right-5 h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
    </Link>
  );
}

export function BentoImage({
  imageKey,
  className,
  priority,
  objectPosition,
  overlay = "medium",
  children,
}: {
  imageKey: SiteImageKey;
  className?: string;
  priority?: boolean;
  objectPosition?: string;
  overlay?: "none" | "light" | "medium" | "strong";
  children?: ReactNode;
}) {
  const img = getSiteImage(imageKey);
  const focus = objectPosition ?? img.focus;
  const overlays = {
    none: "",
    light: "from-black/10 via-transparent to-black/20",
    medium: "from-black/15 via-transparent to-black/35",
    strong: "from-black/25 via-black/10 to-black/50",
  };

  return (
    <div className={cn("relative h-full min-h-[280px] w-full overflow-hidden rounded-[inherit]", className)}>
      <Image
        src={img.src}
        alt={img.alt}
        fill
        priority={priority}
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 40vw"
        className="object-cover"
        style={{ objectPosition: focus }}
      />
      {overlay !== "none" && (
        <div className={cn("absolute inset-0 bg-gradient-to-b pointer-events-none", overlays[overlay])} />
      )}
      {children}
    </div>
  );
}

export function BentoVisual({
  variant = "calm",
  className,
  imageKey,
  imagePriority,
  objectPosition,
  overlay,
  children,
}: {
  variant?: "calm" | "warm" | "focus";
  className?: string;
  imageKey?: SiteImageKey;
  imagePriority?: boolean;
  objectPosition?: string;
  overlay?: "none" | "light" | "medium" | "strong";
  children?: ReactNode;
}) {
  if (imageKey) {
    return (
      <BentoImage
        imageKey={imageKey}
        className={className}
        priority={imagePriority}
        objectPosition={objectPosition}
        overlay={overlay}
      >
        {children}
      </BentoImage>
    );
  }

  const gradients = {
    calm: "from-sage/40 via-lavender/25 to-muted-blue/30",
    warm: "from-sand/50 via-primary/25 to-lavender/20",
    focus: "from-primary/35 via-sage/30 to-sand/25",
  };

  return (
    <div
      className={cn(
        "relative h-full min-h-[280px] w-full overflow-hidden rounded-[inherit] bg-gradient-to-br",
        gradients[variant],
        className
      )}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.35),transparent_55%)]" />
      <div className="absolute -bottom-10 -right-10 h-48 w-48 rounded-full bg-white/20 blur-3xl" />
      <div className="absolute top-1/3 -left-8 h-32 w-32 rounded-full bg-primary/15 blur-2xl animate-bg-orb-a" />
      {children}
    </div>
  );
}
