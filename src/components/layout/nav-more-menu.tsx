"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, MoreHorizontal } from "lucide-react";
import { cn } from "@/lib/utils";
import { useLocale } from "@/components/providers/locale-provider";

type NavKey =
  | "home"
  | "mindCompass"
  | "mindMap"
  | "meditate"
  | "journal"
  | "insights"
  | "consult"
  | "profile";

const MORE_ITEMS: { href: string; key: NavKey }[] = [
  { href: "/mind-compass", key: "mindCompass" },
  { href: "/meditate", key: "meditate" },
  { href: "/insights", key: "insights" },
  { href: "/consult", key: "consult" },
  { href: "/profile", key: "profile" },
];

export function NavMoreMenu({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  const { t } = useLocale();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const moreActive = MORE_ITEMS.some((item) => pathname.startsWith(item.href));

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  return (
    <div ref={ref} className="relative shrink-0">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        className={cn(
          "inline-flex items-center gap-1 px-3 xl:px-4 py-2 text-xs xl:text-sm uppercase tracking-[0.14em] rounded-full transition-colors whitespace-nowrap",
          moreActive
            ? "text-foreground font-medium bg-foreground/[0.06]"
            : "text-muted-foreground hover:text-foreground hover:bg-muted/60"
        )}
      >
        <MoreHorizontal className="h-4 w-4 lg:hidden" />
        <span>{t.nav.more}</span>
        <ChevronDown className={cn("h-3.5 w-3.5 transition-transform", open && "rotate-180")} />
      </button>
      {open && (
        <div className="absolute right-0 top-full mt-2 min-w-[220px] bento-surface py-2 z-50 shadow-xl">
          {MORE_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => {
                setOpen(false);
                onNavigate?.();
              }}
              className={cn(
                "block px-4 py-2.5 text-sm hover:bg-muted/80 transition-colors",
                pathname.startsWith(item.href) && "text-primary font-medium bg-primary/8"
              )}
            >
              {t.nav[item.key]}
            </Link>
          ))}
          <div className="my-1 border-t border-border/60" />
          <Link
            href="/crisis"
            onClick={() => {
              setOpen(false);
              onNavigate?.();
            }}
            className="block px-4 py-2.5 text-sm text-muted-foreground hover:bg-muted/80"
          >
            {t.nav.emergencySupport}
          </Link>
        </div>
      )}
    </div>
  );
}
