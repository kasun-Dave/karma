"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Shield, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { useLocale } from "@/components/providers/locale-provider";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { LanguageSwitcher } from "@/components/layout/language-switcher";
import { BrandLogo } from "@/components/layout/brand-logo";
import { ButtonLink } from "@/components/ui/button-link";
import { NavMoreMenu } from "@/components/layout/nav-more-menu";

const PRIMARY_NAV = [
  { href: "/home", key: "home" as const },
  { href: "/mind-map", key: "mindMap" as const, count: 12 },
  { href: "/journal", key: "journal" as const },
];

const MOBILE_NAV = [
  { href: "/home", key: "home" as const },
  { href: "/mind-map", key: "mindMap" as const },
  { href: "/mind-compass", key: "mindCompass" as const },
  { href: "/check-in", key: "checkIn" as const },
  { href: "/journal", key: "journal" as const },
  { href: "/meditate", key: "meditate" as const },
  { href: "/insights", key: "insights" as const },
  { href: "/consult", key: "consult" as const },
  { href: "/profile", key: "profile" as const },
];

function NavLink({
  href,
  active,
  children,
  onClick,
}: {
  href: string;
  active: boolean;
  children: React.ReactNode;
  onClick?: () => void;
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className={cn(
        "px-3 xl:px-4 py-2 text-xs xl:text-sm uppercase tracking-[0.14em] rounded-full transition-colors whitespace-nowrap shrink-0",
        active
          ? "text-foreground font-medium bg-foreground/[0.06]"
          : "text-muted-foreground hover:text-foreground hover:bg-muted/60"
      )}
    >
      {children}
    </Link>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const { t } = useLocale();

  return (
    <header className="sticky top-0 z-50 bg-background/65 backdrop-blur-xl">
      <div className="w-full px-5 sm:px-8 lg:px-10 xl:px-14 2xl:px-16">
        <div className="flex h-16 items-center justify-between gap-4 max-w-[1520px] mx-auto">
          <BrandLogo href="/home" onClick={() => setOpen(false)} className="shrink-0 tracking-[0.28em]" />

          <nav className="hidden lg:flex items-center gap-0.5 flex-1 justify-center min-w-0">
            {PRIMARY_NAV.map((item) => {
              const active = pathname.startsWith(item.href);
              return (
                <NavLink key={item.href} href={item.href} active={active}>
                  {t.nav[item.key]}
                  {"count" in item && item.count ? (
                    <sup className="ml-0.5 text-[9px] text-muted-foreground align-super">{item.count}</sup>
                  ) : null}
                </NavLink>
              );
            })}
            <NavMoreMenu />
          </nav>

          <div className="hidden lg:flex items-center gap-1.5 shrink-0">
            <LanguageSwitcher />
            <Link
              href="/crisis"
              title={t.nav.emergencySupport}
              className="p-2 rounded-full text-muted-foreground hover:text-foreground hover:bg-muted/60 transition-colors"
            >
              <Shield className="h-4 w-4" />
            </Link>
            <ThemeToggle />
            <ButtonLink href="/login" variant="ghost" size="sm" className="rounded-full px-4 text-xs uppercase tracking-[0.12em]">
              {t.nav.signIn}
            </ButtonLink>
            <ButtonLink href="/check-in" size="sm" className="rounded-full px-5 shadow-md shadow-primary/15">
              {t.nav.checkIn}
            </ButtonLink>
          </div>

          <div className="flex lg:hidden items-center gap-0.5 shrink-0">
            <LanguageSwitcher />
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setOpen(!open)}
              className="p-2 rounded-full hover:bg-muted/80"
              aria-label={open ? "Close menu" : "Open menu"}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {open && (
        <nav className="lg:hidden border-t border-border/40 bg-background/95 backdrop-blur-xl px-4 py-4 space-y-1 max-h-[70vh] overflow-y-auto">
          {MOBILE_NAV.map((item) => {
            const active = pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={cn(
                  "block px-4 py-3 text-sm rounded-2xl transition-colors",
                  active
                    ? "text-primary font-medium bg-primary/10"
                    : "text-muted-foreground hover:bg-muted/80"
                )}
              >
                {t.nav[item.key]}
              </Link>
            );
          })}
          <Link
            href="/crisis"
            onClick={() => setOpen(false)}
            className="block px-4 py-3 text-sm text-muted-foreground hover:bg-muted/80 rounded-2xl"
          >
            {t.nav.emergencySupport}
          </Link>
          <ButtonLink href="/check-in" onClick={() => setOpen(false)} className="w-full mt-2 rounded-full">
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
    <footer className={cn("border-t border-border/40 bg-background/60 backdrop-blur-sm mt-auto", compact ? "" : "py-12")}>
      <div className="w-full px-5 sm:px-8 lg:px-10 xl:px-14 2xl:px-16 max-w-[1520px] mx-auto py-6 flex flex-col sm:flex-row justify-between gap-4">
        <div>
          <BrandLogo href="/home" size="sm" className="pointer-events-auto" />
          {!compact && (
            <p className="text-sm text-muted-foreground mt-1 max-w-sm">{t.brand.tagline}</p>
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
      <p className="text-xs text-muted-foreground text-center pb-4 px-4">
        © {new Date().getFullYear()} {t.brand.name}. {t.footer.disclaimer}
      </p>
    </footer>
  );
}
