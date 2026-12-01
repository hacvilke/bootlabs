# Architecture

## Goals

1. **Mobile-first** — most students use low-cost Android phones. Server-rendered pages, small client bundles, bottom tab navigation, ≥44px touch targets, no horizontal overflow.
2. **Data-driven** — no hardcoded subjects or lessons. Everything (subjects, grades, modules, topics, lessons, quizzes, flashcards) lives in PostgreSQL and is managed by administrators.
3. **Expandable** — new subjects, grades and examination programmes are rows, not code. Only subject-specific *tools* require code (registered in `src/components/tools/subject-tool.tsx`).
4. **Safe content pipeline** — AI-generated or imported content lands as `draft`/`in_review` and must be approved by an admin before students see it.

## Layers

```
Browser (React 19 client components: quiz player, flashcards, tools, tutor chat)
   │  relative fetch()  /api/attempts /api/progress /api/tutor
Next.js 16 (Vercel)
   ├─ Server Components  → lib/data.ts → Supabase (anon key, RLS enforced)
   ├─ Server Actions     → admin mutations (role checked + RLS enforced)
   ├─ proxy.ts           → session refresh, /dashboard & /admin protection
   └─ API routes         → input-validated writes (attempts, progress, tutor)
Supabase
   ├─ PostgreSQL + Row Level Security (public read for published content,
   │   owner-only rows for student activity, admin-only writes for content)
   └─ Auth (email/password; profile row auto-created by trigger)
```

## Security model

- The **anon key** is public by design; every table has RLS. Published content is world-readable (students can browse without accounts). Student rows (`lesson_progress`, `quiz_attempts`, `bookmarks`, `flashcard_reviews`, `tutor_*`) are readable/writable only by their owner.
- Admin writes are double-checked: server actions verify `profiles.role = 'admin'`, and the database enforces the same via `public.is_admin()` policies — a compromised client cannot bypass RLS.
- The **service role key** exists server-side only (`lib/supabase/admin.ts`, marked `server-only`) and is not used in normal request paths.
- All API payloads are validated before insertion.

## Offline-ready design (future)

- All learning content is fetched through `lib/data.ts` — a single seam where a local cache (IndexedDB via a service worker, or SQLite in Capacitor) can be added.
- Quiz marking is client-side; attempts POST to the server and can be queued offline and synced later.
- The PWA manifest is in place; a service worker with content caching is the planned next step.

## Watermelon UI usage

Installed from the real registry (`registry.watermelon.sh`) via the shadcn CLI:
`gauge` (quiz results), `stats-1`, `faq-1`, `footer-2`, `step-indicator`, `labeled-progress-indicator`, plus the `flip-card` flip interaction adapted into the study flashcard deck (`components/learn/flashcard-deck.tsx`). Base primitives (button, card, tabs, dialog, accordion, sheet, table, etc.) follow shadcn/ui conventions so Watermelon components drop in cleanly.

## Development stages

| Stage | Scope | Status |
|---|---|---|
| 1 | Setup, design system, navigation, homepage | ✅ |
| 2 | Auth, database, student dashboard | ✅ |
| 3 | Subject catalogue, grades, topic navigation | ✅ |
| 4 | Lesson engine, worked examples, notes | ✅ |
| 5 | Quiz engine, flashcards, marking | ✅ (timed tests/mock exams: schema ready, UI next) |
| 6 | Subject-specific tools | ✅ first tool per subject; more per roadmap docs |
| 7 | AI tutor + recommendations | ✅ tutor (needs `OPENAI_API_KEY`); weak-topic recommendations on dashboard |
| 8 | Admin dashboard + content management | ✅ core (subjects CRUD, publish, review queue); lesson editor next |
| 9 | Populate & review the 7 subjects | ✅ flagship topic complete per subject; remaining topics tracked in docs/subjects |
| 10 | Testing, optimisation, deployment, Android packaging | ✅ deployed; Capacitor configured (see ANDROID-IOS.md) |
