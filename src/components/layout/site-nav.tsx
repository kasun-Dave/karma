"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Shield } from "lucide-react";
import { cn } from "@/lib/utils";
import { useLocale } from "@/components/providers/locale-provider";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { LanguageSwitcher } from "@/components/layout/language-switcher";
import { BrandLogo } from "@/components/layout/brand-logo";
import { ButtonLink } from "@/components/ui/button-link";

const NAV_KEYS = [
  { href: "/home", key: "home" as const },
  { href: "/mind-compass", key: "mindCompass" as const },
  { href: "/mind-map", key: "mindMap" as const },
  { href: "/meditate", key: "meditate" as const },
  { href: "/journal", key: "journal" as const },
  { href: "/insights", key: "insights" as const },
  { href: "/consult", key: "consult" as const },
  { href: "/profile", key: "profile" as const },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const { t } = useLocale();

  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/75 backdrop-blur-md">
      <div className="max-w-6xl mx-auto flex items-center justify-between px-4 lg:px-8 h-16">
        <BrandLogo href="/home" onClick={() => setOpen(false)} />

        <nav className="hidden lg:flex items-center gap-1">
          {NAV_KEYS.map((item) => {
            const active = pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "px-3 py-2 text-sm rounded-lg transition-colors",
                  active
                    ? "text-primary font-medium bg-primary/10"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted"
                )}
              >
                {t.nav[item.key]}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center gap-1">
          <LanguageSwitcher />
          <Link
            href="/crisis"
            className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground px-2 py-1.5 rounded-lg hover:bg-muted"
          >
            <Shield className="h-3.5 w-3.5" />
            {t.nav.support}
          </Link>
          <ThemeToggle />
          <ButtonLink href="/check-in" size="sm">{t.nav.checkIn}</ButtonLink>
        </div>

        <div className="flex lg:hidden items-center gap-1">
          <LanguageSwitcher />
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setOpen(!open)}
            className="p-2 rounded-lg hover:bg-muted"
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="lg:hidden border-t border-border/60 bg-background/85 backdrop-blur-md px-4 py-4 space-y-1">
          {NAV_KEYS.map((item) => {
            const active = pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={cn(
                  "block px-4 py-3 text-sm rounded-xl transition-colors",
                  active
                    ? "text-primary font-medium bg-primary/10"
                    : "text-muted-foreground hover:bg-muted"
                )}
              >
                {t.nav[item.key]}
              </Link>
            );
          })}
          <Link
            href="/crisis"
            onClick={() => setOpen(false)}
            className="block px-4 py-3 text-sm text-muted-foreground hover:bg-muted rounded-xl"
          >
            {t.nav.emergencySupport}
          </Link>
          <ButtonLink href="/check-in" onClick={() => setOpen(false)} className="w-full mt-2">
            {t.nav.beginCheckIn}
          </ButtonLink>
        </nav>
      )}
    </header>
  );
}

export function SiteFooter({ compact = false }: { compact?: boolean }) {
  const { t } = useLocale();

  return (
    <footer className={cn("border-t border-border/60 bg-background/70 backdrop-blur-sm", compact ? "mt-auto" : "py-12")}>
      <div className="max-w-6xl mx-auto px-4 lg:px-8 py-6 flex flex-col sm:flex-row justify-between gap-4">
        <div>
          <BrandLogo href="/home" size="sm" className="pointer-events-auto" />
          {!compact && (
            <p className="text-sm text-muted-foreground mt-1 max-w-xs">{t.brand.tagline}</p>
          )}
        </div>
        <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
          <Link href="/privacy" className="hover:text-foreground">{t.footer.privacy}</Link>
          <Link href="/terms" className="hover:text-foreground">{t.footer.terms}</Link>
          <Link href="/safety" className="hover:text-foreground">{t.footer.safety}</Link>
          <Link href="/crisis" className="hover:text-foreground">{t.nav.emergencySupport}</Link>
          <Link href="/contact" className="hover:text-foreground">{t.footer.contact}</Link>
        </div>
      </div>
      <p className="text-xs text-muted-foreground text-center pb-4">
        © {new Date().getFullYear()} {t.brand.name}. {t.footer.disclaimer}
      </p>
    </footer>
  );
}
