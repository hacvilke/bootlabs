# BootLabs — Architecture

## System diagram (conceptual)

```
Roblox Studio  ──(Rojo plugin)──  rojo serve  ──(rojo build / syncback)──  place file (.rbxl)
                                                                                 │
                                                                     bootlabs snapshot
                                                                     (rbx_binary / rbx_xml → WeakDom)
                                                                                 │
                                                              serialised Instance tree (git-tracked files)
                                                                                 │
                                        ┌────────────────────────────────────────┼─────────────────────────────┐
                                        │                                        │                             │
                                 bootlabs diff/merge                    git (GitHub repo)              bootlabs publish
                                   (local CLI)                                   │                     (Open Cloud API)
                                        │                                        │
                                 bootlabs login ──────────────────────▶  BootLabs web app (Next.js)
                                                                          ├─ Supabase (Postgres + Auth + Realtime)
                                                                          └─ Visual diff / merge-request UI
```

## CLI — `bootlabs` (Rust)

**Why Rust:** it's Rojo's own language, and the Roblox DOM parsing problem is already solved as public Rust crates by Rojo's maintainers. Building in a different language would mean re-implementing or FFI-wrapping that parser — Rust lets us depend on it directly.

**Core dependencies (all real, published by `rojo-rbx`):**
| Crate | Purpose |
|---|---|
| `rbx_dom_weak` | Weakly-typed Roblox DOM (`WeakDom`) — the in-memory Instance tree representation. |
| `rbx_types` | Roblox value types (`Vector3`, `Color3`, `NumberSequence`, etc.) shared across the DOM crates. |
| `rbx_reflection` + `rbx_reflection_database` | Metadata about every Instance class and property (what properties exist, their types, defaults). |
| `rbx_binary` | Serialise/deserialise `.rbxl`/`.rbxm` (binary place/model format). |
| `rbx_xml` | Serialise/deserialise `.rbxlx`/`.rbxmx` (XML place/model format). |

**What BootLabs adds on top (the actual product):**
1. **Snapshot serialiser** — walks a `WeakDom`, writes one small, stably-ordered file per Instance (or per logical subtree) to disk in a git-diffable text format (not binary), so `git diff` and BootLabs's own diff tool both work on readable content. Property values are written in a canonical, sorted order so unrelated changes don't produce noisy diffs.
2. **Diff engine** — tree-diff over two `WeakDom`s (or their serialised snapshots): matches instances across trees by a stable identity (Roblox's `Instance:GetAttribute` scheme or a BootLabs-assigned UUID attribute, since Roblox Referents aren't stable across saves), then reports added / removed / reparented / reordered instances and changed properties.
3. **Three-way merge engine** — given a common ancestor snapshot plus two divergent snapshots, merges non-conflicting changes automatically (same algorithm shape as a text 3-way merge, adapted to a tree + property model) and emits a conflict list for anything genuinely ambiguous.
4. **CLI shell** — subcommands, config (`bootlabs.toml`), calling `rojo build`/`rojo syncback` as external processes, and talking to the BootLabs web API for login/locks/hosted diffs.

## Web app (Next.js + Supabase)

Reuses the same stack and conventions already proven in this workspace:
- **Next.js (App Router) + TypeScript**
- **Tailwind CSS v4**
- **UI**: shadcn/ui conventions as the base primitive layer, **Watermelon UI** for dashboards/blocks/templates, **React Bits** for marketing-page animation/background/text-effect components (all three are shadcn-CLI-registry compatible, so they install and compose the same way).
- **Supabase**: Postgres (teams, projects, snapshots, diffs, merge requests, locks), Auth (GitHub OAuth, matching the audience's existing GitHub-centric workflow), Realtime (live lock indicators, merge-request comments).
- **Vercel**: hosting/deployment, same as the existing connected account.

### Why the diff/merge *logic* lives in the CLI, not the web app
The CLI is the source of truth for the actual tree-diff/merge algorithm (it needs to run locally against a live Rojo project). The web app's job is **presentation and collaboration**: it receives a diff payload (JSON) the CLI uploads via `bootlabs diff --open`, renders it, and hosts the asynchronous review conversation (comments, approvals) around it. This keeps the hard binary-format logic in one place (Rust/CLI) and the UI in the stack best suited for it (Next.js/web).

## Data model (see `05-DATABASE-SCHEMA.md` for full DDL)
Core entities: `teams`, `team_members`, `projects` (linked GitHub repo), `snapshots`, `diffs`, `merge_requests`, `merge_comments`, `locks`.

## Security
- GitHub OAuth for login; no BootLabs account holds Roblox or GitHub credentials beyond an OAuth token used to read repo metadata (not code).
- Open Cloud API keys (for `bootlabs publish`, v2) are stored encrypted, scoped to the minimum required Open Cloud permissions (`universe-places:write` only), never logged.
- Diff payloads uploaded to the web app contain only structural/property data (no live game secrets); teams can self-host the CLI-only workflow without ever uploading anything if they don't need the web UI.
