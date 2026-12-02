# BootLabs

Git-for-Roblox-places: version control, diffing, and merging for Roblox place content (terrain, UI, models, layout) that Rojo deliberately doesn't manage.

Rojo solved version control for scripts. BootLabs solves it for everything else — the gap Roblox's own public roadmap doesn't plan to close until Early 2027.

## Docs
- [`docs/00-OVERVIEW.md`](docs/00-OVERVIEW.md) — vision, problem, why it's buildable now
- [`docs/01-FEATURES.md`](docs/01-FEATURES.md) — full feature list (CLI, web app, GitHub integration, v2 roadmap)
- [`docs/02-ARCHITECTURE.md`](docs/02-ARCHITECTURE.md) — technical design, `rbx-dom` crates, stack
- [`docs/03-CLI-SPEC.md`](docs/03-CLI-SPEC.md) — `bootlabs` CLI command reference
- [`docs/04-UI-DESIGN-SYSTEM.md`](docs/04-UI-DESIGN-SYSTEM.md) — Watermelon UI / shadcn / React Bits mapping
- [`docs/05-DATABASE-SCHEMA.md`](docs/05-DATABASE-SCHEMA.md) — Supabase schema
- [`docs/06-ROADMAP.md`](docs/06-ROADMAP.md) — staged build plan

## Status
Pre-implementation. Specs complete, infrastructure (GitHub, Vercel, Supabase) provisioned and empty, build starting at Stage 1 (web foundation).
