# WAY

**Understand your inner world. Find your way forward.**

WAY is a calm, privacy-first wellbeing **website** for self-reflection, guided meditation, and professional support discovery — starting in Sri Lanka with English and Sinhala support.

> WAY is **not** an AI therapist. It does not diagnose, prescribe, or make medical claims.

## Tech Stack

- **Next.js 16** (App Router) + TypeScript
- **Tailwind CSS 4** + shadcn-style UI components
- **Framer Motion** for subtle animations
- **Supabase** (auth, Postgres, RLS, storage)
- **React Hook Form + Zod** validation
- **Mock AI service** (`WellbeingAssistantService`) — ready for OpenAI integration

## Getting Started

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Demo Mode

The site runs in demo mode with sample data — no Supabase connection required. Sign up or log in to explore the full experience with pre-populated check-ins, journal entries, and Mind Compass insights.

### Supabase Setup

1. Create a Supabase project
2. Run migrations in order:
   ```bash
   supabase db push
   # Or manually run:
   # supabase/migrations/001_initial_schema.sql
   # supabase/migrations/002_rls_policies.sql
   ```
3. Run seed data: `supabase/seed.sql`
4. Copy credentials to `.env.local`

## Project Structure

```
src/
├── app/
│   ├── (app)/          # Member pages (top nav + footer)
│   ├── (auth)/         # Login, signup, forgot password
│   ├── admin/          # Admin dashboard
│   ├── api/ai/         # Rate-limited AI endpoint
│   └── crisis/         # Crisis support page
├── components/
│   ├── ui/             # Reusable UI primitives
│   ├── layout/         # Site nav, page headers, footer
│   ├── graphics/       # Hero SVG (shadowy figure + lotus)
│   └── providers/      # Theme, demo context
├── services/
│   └── wellbeing-assistant.ts  # Mock AI with safety rules
├── lib/
│   ├── constants.ts    # Brand, copy, navigation
│   └── supabase/       # Client + server helpers
├── data/mock/          # Demo seed data
└── types/              # TypeScript definitions
supabase/
├── migrations/         # Schema + RLS
└── seed.sql            # Meditations + professionals
```

## Site Structure

| Page | Description |
|------|-------------|
| `/` | Marketing homepage |
| `/signup`, `/login` | Account access |
| `/onboarding` | 6-step gentle onboarding |
| `/home` | Member home |
| `/check-in` | Daily emotional check-in |
| `/mind-compass` | Pattern insights (not diagnoses) |
| `/mind-map` | Mental health awareness hub (constellation map) |
| `/mind-map/[topic]` | Topic detail — education, Mind Lens, activities |
| `/meditate` | Meditation library + player |
| `/journal` | Private journaling |
| `/insights` | Trend visualizations |
| `/consult` | Professional discovery + booking |
| `/profile` | Privacy center + settings |
| `/crisis` | Emergency support resources |
| `/admin` | Admin dashboard |

## Safety Architecture

- Crisis keyword detection in `WellbeingAssistantService`
- Calm crisis page at `/crisis` with Sri Lanka resources
- Safety flags table + admin review queue
- All AI responses pass safety rules (no diagnosis, no certainty language)
- Prominent emergency support in Profile and site footer

## Mind Map Awareness Hub

The **Mind Map** (`/mind-map`) is a bilingual mental health awareness hub with an interactive constellation of 12 topics.

### Structure

- **Data:** `src/data/mind-map/` — typed topic content separated from UI
  - `types.ts` — TypeScript interfaces
  - `meta.ts` — icons, colours, constellation positions, related topics
  - `locales/en.ts` — full English content
  - `locales/si.ts` — Sinhala content (titles, UI strings; extends English structure)
- **Components:** `src/components/mind-map/` — constellation map, Mind Lens check-in, mini-activities, topic detail view

### Languages

- **English** and **Sinhala** are fully supported via the language switcher
- **Hindi** keys exist in i18n but Mind Map content falls back to English until Hindi translations are complete

### Safety principles

- Never diagnoses users or assigns medical probabilities
- Mind Lens is a reflection tool, not a clinical assessment
- Mini-activities are optional, brief, and not treatment
- Urgent support signposting links to `/crisis`
- Fictional composite stories only — no real patient data

### Adding a new topic

1. Add slug to `TopicSlug` in `types.ts`
2. Add metadata (position, icon, related) in `meta.ts`
3. Add full content in `locales/en.ts` and Sinhala in `locales/si.ts`
4. Optionally add a mini-activity type in `mini-activity.tsx`

## Localization

English and Sinhala architecture from day one. Language preference stored in profile; meditation content includes Sinhala collection.

## Future Integrations

- OpenAI / LLM via `WellbeingAssistantService` interface
- Stripe payments for consultation bookings
- Supabase Storage for voice notes and meditation audio

## License

Private — all rights reserved.
