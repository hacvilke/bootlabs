# JamLearn — Jamaican Secondary Education Platform

**Jamaican education. Built for Jamaican students.**

Free lessons, worked examples, quizzes, flashcards, exam preparation and subject-specific tools for Grade 11 students, aligned to CSEC and City & Guilds / CVQ programmes. Free during launch — no locked subjects, no paid features.

## Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router, Turbopack) |
| Language | TypeScript |
| UI | React 19, Tailwind CSS v4, shadcn/ui conventions, [Watermelon UI](https://ui.watermelon.sh) components |
| Backend | Next.js server components, server actions and API routes |
| Database | PostgreSQL on Supabase (RLS enforced) |
| Auth | Supabase Auth (email/password; sessions refreshed in `src/proxy.ts`) |
| Deployment | Vercel |
| Mobile | PWA manifest + Capacitor config for Android/iOS packaging |

## Getting started

```bash
npm install
cp .env.example .env.local   # fill in values
npm run dev
```

### Environment variables

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Public anon key (RLS applies) |
| `SUPABASE_SERVICE_ROLE_KEY` | Server-only admin key (never exposed to the client) |
| `OPENAI_API_KEY` | Optional — enables the AI tutor |
| `OPENAI_MODEL` | Optional — tutor model override |

## Project structure

```
src/
  app/                    # routes (App Router)
    (auth)/login,signup   # authentication
    subjects/[slug]/      # subject detail → [topicSlug] lesson/quiz/flashcards
    dashboard/            # student dashboard (auth required)
    admin/                # admin dashboard + content review (admin role)
    tutor/                # AI tutor chat
    api/                  # attempts, progress, tutor endpoints
  components/
    ui/                   # shadcn + Watermelon UI components
    watermelon/           # Watermelon UI composite components
    shell/                # app shell: top nav + mobile bottom tab bar
    learn/                # quiz player, flashcards, worked examples, markdown
    subjects/             # subject cards
    tools/                # subject-specific interactive tools (7 at launch)
  lib/
    supabase/             # server/client/admin Supabase clients
    data.ts               # typed data fetchers
    types.ts              # domain types
  proxy.ts                # session refresh + route protection (Next 16 proxy)
supabase/                 # database schema migration (also applied remotely)
docs/                     # architecture, database, per-subject research
```

## Documentation

- [Architecture](docs/ARCHITECTURE.md)
- [Database schema](docs/DATABASE.md)
- [Content sourcing & copyright policy](docs/CONTENT-SOURCING.md)
- [Android APK / iOS IPA packaging](docs/ANDROID-IOS.md)
- Subject research: [English A](docs/subjects/english-a.md) · [Mathematics](docs/subjects/mathematics.md) · [Physics](docs/subjects/physics.md) · [History](docs/subjects/history.md) · [Customer Service](docs/subjects/customer-service.md) · [POA](docs/subjects/principles-of-accounts.md) · [EDPM](docs/subjects/edpm.md)

## Admin access

An administrator account manages subjects, publishes content and reviews AI-generated drafts at `/admin`. AI-generated content never publishes without human approval (see the review queue).

## Legal

JamLearn is an independent study platform, not affiliated with or endorsed by CXC®. Official past papers are linked, never republished. All practice questions are platform-created or clearly labelled.
