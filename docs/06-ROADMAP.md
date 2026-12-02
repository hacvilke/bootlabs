# BootLabs — Build Roadmap

## Stage 1 — Web foundation (this repo, Next.js)
- Project setup: Next.js App Router, TypeScript, Tailwind v4, shadcn/ui init.
- Install Watermelon UI + React Bits components (verified against their live catalogues, never invented).
- Marketing site: hero, how-it-works, FAQ, footer.
- Supabase project: schema from `05-DATABASE-SCHEMA.md`, RLS policies, GitHub OAuth.

## Stage 2 — Dashboard shell
- Auth flow (sign up/login via GitHub OAuth).
- Team creation, invites, project linking (GitHub repo reference only).
- Empty-state dashboard (no CLI yet, but the web app is ready to receive data).

## Stage 3 — CLI v0 (Rust)
- `bootlabs init`, `bootlabs snapshot` using `rbx_binary`/`rbx_xml`/`rbx_dom_weak`.
- Snapshot serialiser (stable, git-diffable text format).
- Local-only `bootlabs diff` (terminal output, no web upload yet).

## Stage 4 — Diff upload + visual viewer
- `bootlabs diff --open` uploads a diff payload to the web app.
- Visual diff viewer screen (the actual product surface — hand-built, not a template).
- `bootlabs login` device-code auth flow.

## Stage 5 — Merge engine
- Three-way merge algorithm in the CLI.
- Conflict reporting (CLI + web).
- Merge request flow in the web app (open, comment, approve, merge).

## Stage 6 — Collaboration features
- Advisory locks (CLI + Realtime-backed web indicators).
- Activity feed.
- `bootlabs-diff-action` GitHub Action for automatic PR comments.

## Stage 7 — Publish & polish
- `bootlabs publish` via Open Cloud.
- Billing/pricing (if monetised).
- Docs site completion, public launch.

## Stage 8+ — v2 directions (see `01-FEATURES.md` section D)
- Open Cloud / MCP bridge.
- `bootlabs create` project scaffolding tool.
- Testing/CI layer on `rocale-cli`.

---
**Starting point for the next working session:** Stage 1 — scaffold the Next.js app with the UI stack wired up (shadcn + Watermelon UI + React Bits), since that's self-contained, has no external Roblox/Rust dependency, and gives something real to look at immediately.
