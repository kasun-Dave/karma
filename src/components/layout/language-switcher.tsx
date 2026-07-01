"use client";

import { useEffect, useRef, useState } from "react";
import { Globe, Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { LOCALES, type Locale } from "@/lib/i18n";
import { useLocale } from "@/components/providers/locale-provider";
import { Button } from "@/components/ui/button";

interface LanguageSwitcherProps {
  variant?: "default" | "hero";
}

export function LanguageSwitcher({ variant = "default" }: LanguageSwitcherProps) {
  const { locale, setLocale, t } = useLocale();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const current = LOCALES.find((l) => l.code === locale) ?? LOCALES[0];

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const label = (code: Locale) => t.language[code];

  return (
    <div ref={ref} className="relative">
      <Button
        variant="ghost"
        size="sm"
        onClick={() => setOpen(!open)}
        aria-label={t.language.label}
        aria-expanded={open}
        className={cn(
          "gap-1.5 rounded-lg px-2 h-9",
          variant === "hero" && "text-hero-fg hover:text-hero-fg hover:bg-hero-fg/10"
        )}
      >
        <Globe className="h-4 w-4 shrink-0" />
        <span className="text-xs font-medium hidden sm:inline">{current.short}</span>
      </Button>

      {open && (
        <div
          className="absolute right-0 top-full mt-1 min-w-[160px] rounded-xl border border-border bg-card shadow-lg py-1 z-50"
          role="menu"
        >
          <p className="px-3 py-2 text-xs text-muted-foreground border-b border-border">
            {t.language.label}
          </p>
          {LOCALES.map((lang) => (
            <button
              key={lang.code}
              type="button"
              role="menuitem"
              onClick={() => {
                setLocale(lang.code);
                setOpen(false);
              }}
              className={cn(
                "w-full flex items-center justify-between gap-2 px-3 py-2.5 text-sm text-left hover:bg-muted transition-colors",
                locale === lang.code && "text-primary font-medium"
              )}
            >
              <span>{label(lang.code)}</span>
              {locale === lang.code && <Check className="h-4 w-4 shrink-0" />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
