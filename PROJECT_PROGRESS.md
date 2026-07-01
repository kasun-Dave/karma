# WAY — Project Progress Summary

This document summarizes work completed on the **WAY** wellbeing website (`C:\Development\Meditation\Karma`) through the current development session.

---

## Overview

WAY is a calm, privacy-first wellbeing **website** (not a mobile app) for self-reflection, guided meditation, journaling, pattern insights, and professional support discovery — with a Sri Lanka focus and multi-language support.

**Stack:** Next.js 16 (App Router), TypeScript, Tailwind CSS 4, Framer Motion, Supabase-ready architecture, mock AI service, demo mode.

**Dev server:** `npm run dev` — runs on **port 3001** when port 3000 is in use locally.

---

## 1. Initial Platform Build

Built the full platform from an empty workspace:

### Routes (24 pages)

| Route | Purpose |
|-------|---------|
| `/` | Marketing landing page |
| `/signup`, `/login`, `/forgot-password` | Authentication |
| `/onboarding` | 6-step gentle onboarding |
| `/home` | Member dashboard |
| `/check-in` | Daily emotional check-in |
| `/mind-compass` | Pattern insights (not diagnoses) |
| `/meditate`, `/meditate/[id]` | Meditation library + player |
| `/journal` | Private journaling |
| `/insights` | Trend visualizations |
| `/consult`, `/consult/[id]` | Professional discovery + profiles |
| `/profile` | Privacy center + settings |
| `/crisis` | Emergency support resources |
| `/admin` | Admin dashboard |
| `/privacy`, `/terms`, `/safety`, `/contact` | Legal & info pages |
| `/auth/callback` | OAuth callback |
| `/api/ai` | Rate-limited AI endpoint |

### Core features

- **Landing page** with hero SVG graphic (meditating figure + lotus)
- **Auth flow** — signup, login, forgot password
- **Onboarding** — 6 steps (name, language, reasons, mood, support style, privacy)
- **Member area** — check-in, Mind Compass, meditate, journal, insights, consult, profile
- **Mock AI service** (`wellbeing-assistant.ts`) with safety rules and crisis detection
- **Supabase schema** — migrations for schema, RLS, Apple auth/health
- **Demo mode** — works without Supabase via `DemoProvider`
- **Design system** — sanctuary palette, cards, buttons, sliders, badges
- **Crisis UI** — Sri Lanka emergency resources (119, Sumithrayo, 1990)
- **README** and `.env.example`

---

## 2. Website UX (Not App Shell)

Reframed the product as a **website**, not an app:

- Removed sidebar + bottom tab **app shell**
- Added **top navigation + footer** (`SiteHeader`, `SiteFooter` in `site-nav.tsx`)
- Removed PWA / apple-web-app metadata
- Updated copy and README to say “website”

---

## 3. Light Mode Fixes

Fixed broken/unreadable light mode on the landing hero:

- Added `--hero-fg` CSS variables for readable hero text in light mode
- Theme-aware `.gradient-hero` (separate dark mode rules)
- Tailwind `@custom-variant dark` for class-based dark mode
- Theme toggle uses `resolvedTheme`
- Default theme set to `system`
- Removed hardcoded dark gradient that hid content in light mode

---

## 4. Hero Layout & Graphic

- **Removed box-like background** from hero SVG (`hero-graphic.tsx`) so the graphic blends into the page gradient
- **Tightened hero layout** so title, tagline, and CTAs stay above the fold (smaller graphic, single-column flow)
- User request: keep main hero content visible — layout adjusted accordingly

---

## 5. Internationalization (i18n)

Added language support architecture:

- **Languages:** English, Sinhala, Hindi
- **Files:** `src/lib/i18n/locales/en.ts`, `si.ts`, `hi.ts`
- **`LocaleProvider`** + **`LanguageSwitcher`** (globe icon in top nav)
- Landing page, nav, home, profile, and other key strings wired to translations
- Architecture ready to extend remaining pages (journal, consult, FAQ still partly English)

---

## 6. Apple Sign-In & Apple Health

- **Sign in with Apple** button component (`apple-sign-in-button.tsx`)
- Auth service + `/auth/callback` route
- **Apple Health / Watch connect** UI in Profile (`apple-health-connect.tsx`, `use-apple-connection.ts`)
- Supabase migration `003_apple_auth_and_health.sql`
- Production requires Supabase Apple provider + `.env.local` configuration

---

## 7. Back Button & Navigation Fixes

**Problem:** Back buttons and many CTAs did not work — caused by invalid HTML: `<Link><Button>` nests a `<button>` inside an `<a>`, which breaks clicks in browsers.

### Solution

| Component | File | Purpose |
|-----------|------|---------|
| `ButtonLink` | `src/components/ui/button-link.tsx` | Link styled as a button (valid HTML) |
| `BackButton` | `src/components/layout/back-button.tsx` | `router.back()` or explicit `href` |
| `PageHeader` | `src/components/layout/page-header.tsx` | Optional `showBack` / `backHref` |

### Changes

- Replaced all `<Link><Button>` patterns across landing, home, check-in, crisis, profile, site nav, forgot-password
- **Onboarding:** Back on step 0 navigates to `/signup` (no longer disabled)
- **Detail pages:** Back links on meditate `[id]` → `/meditate`, consult `[id]` → `/consult`, check-in complete → `/home`
- **`Button`** default `type="button"` to avoid accidental form submits
- Crisis page tel: links use `<a className={buttonVariants(...)}>` instead of nested button

---

## 8. UI Consistency — Shared Background & Branding

**Goal:** Same logo and ambient background on every page, with transparency so content stays readable, plus subtle animation.

### New components

| Component | File | Purpose |
|-----------|------|---------|
| `SiteBackground` | `src/components/layout/site-background.tsx` | Fixed ambient layer on all pages |
| `BrandLogo` | `src/components/layout/brand-logo.tsx` | Consistent WAY wordmark link |

### SiteBackground includes

- Unified `gradient-site` (sage + lavender, light and dark variants)
- **WAY watermark** at ~3–5% opacity with gentle pulse animation
- **Hero graphic** at ~7% opacity with slow float animation
- **Animated color orbs** (primary, lavender, sage) drifting in the background
- `pointer-events-none`, fixed behind content (`z-index` stacking)
- Respects `prefers-reduced-motion`

### Applied globally

- **`SiteBackground`** mounted in root `src/app/layout.tsx`
- Content wrapper at `relative z-10`
- Removed per-page gradients (`gradient-sanctuary`, `gradient-hero`) from app layout, auth, onboarding, crisis, landing sections
- **Cards** use glass surfaces: `bg-card/90 backdrop-blur-sm border-border/70`
- **Header/footer** use translucent blur: `bg-background/75 backdrop-blur-md`
- **`BrandLogo`** used in site nav, landing nav, auth, onboarding, crisis, legal pages, admin

### CSS additions (`globals.css`)

- `.gradient-site` — unified site-wide gradient
- Existing `.animate-float`, `.animate-pulse-glow` + reduced-motion media query

---

## 9. Key File Locations

```
src/
├── app/
│   ├── layout.tsx              # Root layout + SiteBackground
│   ├── page.tsx                # Landing page
│   ├── (app)/                  # Member pages (header + footer layout)
│   ├── (auth)/                 # Login, signup, forgot password
│   ├── onboarding/
│   ├── crisis/
│   └── admin/
├── components/
│   ├── layout/
│   │   ├── site-background.tsx # Ambient background
│   │   ├── brand-logo.tsx      # Shared logo
│   │   ├── back-button.tsx     # Back navigation
│   │   ├── site-nav.tsx        # Header + footer
│   │   └── page-header.tsx     # Page titles + optional back
│   ├── ui/
│   │   ├── button-link.tsx     # Link-as-button
│   │   └── button.tsx
│   ├── graphics/
│   │   └── hero-graphic.tsx    # Lotus + meditating figure SVG
│   └── providers/
│       ├── locale-provider.tsx
│       ├── theme-provider.tsx
│       └── demo-provider.tsx
├── lib/i18n/                   # en, si, hi translations
├── services/
│   ├── wellbeing-assistant.ts  # Mock AI + safety
│   └── auth-service.ts
└── data/mock/                  # Demo data
supabase/migrations/            # Schema, RLS, Apple auth
```

---

## 10. Build Status

Production build passes:

```bash
npm run build
```

All 24 routes compile successfully (static + dynamic).

---

## 11. Known / Optional Next Steps

- Extend i18n to remaining English-only pages (journal, consult copy, FAQ)
- Configure production Apple auth in Supabase + `.env.local`
- Replace mock AI with real LLM via `WellbeingAssistantService` interface
- Add real meditation audio files
- Legal page copy — placeholders need legal review before production
- Stripe for consultation bookings (future)

---

## 12. Session Timeline (Chronological)

1. Scaffold full WAY platform (landing → admin, Supabase, mock AI, README)
2. Convert from app shell to website (top nav + footer)
3. Fix light mode hero text and gradients
4. Add Sinhala + Hindi i18n + language switcher
5. Fix hero graphic box shade + above-the-fold layout
6. Add Apple Sign-In + Apple Health connect
7. Fix back buttons (`ButtonLink`, `BackButton`, PageHeader back links)
8. Unify UI — `SiteBackground`, `BrandLogo`, glass cards, ambient animation

---

*Generated from development session progress. Last updated: June 2025.*
