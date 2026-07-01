"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ChevronLeft } from "lucide-react";
import { cn } from "@/lib/utils";

interface BackButtonProps {
  href?: string;
  label?: string;
  className?: string;
}

export function BackButton({ href, label = "Back", className }: BackButtonProps) {
  const router = useRouter();

  const classes = cn(
    "inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors mb-4 -ml-1 px-1 py-1 rounded-lg hover:bg-muted",
    className
  );

  if (href) {
    return (
      <Link href={href} className={classes}>
        <ChevronLeft className="h-4 w-4" />
        {label}
      </Link>
    );
  }

  return (
    <button type="button" onClick={() => router.back()} className={classes}>
      <ChevronLeft className="h-4 w-4" />
      {label}
    </button>
  );
}
