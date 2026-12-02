# BootLabs — Full Feature List

Status legend: 🎯 v1 (MVP) · 🧭 v1.x (fast follow) · 🔭 v2+ (future)

## A. CLI (`bootlabs`)

| Feature | Status | Description |
|---|---|---|
| `bootlabs init` | 🎯 | Initialise BootLabs tracking in an existing Rojo project; writes `bootlabs.toml`. |
| `bootlabs snapshot` | 🎯 | Runs `rojo build` under the hood, parses the resulting place file with `rbx_binary`/`rbx_xml` into a `WeakDom`, and serialises it into a diffable, git-friendly tree representation (one file per Instance subtree, stable ordering) committed alongside the Rojo source. |
| `bootlabs status` | 🎯 | Shows which tracked instances changed in Studio since the last snapshot (added / removed / moved / property changes), without needing a full diff. |
| `bootlabs diff <rev-a> <rev-b>` | 🎯 | Structural diff between two git revisions' snapshots: added/removed instances, changed properties (old → new), reparenting, reordering. Terminal output by default. |
| `bootlabs diff --open` | 🎯 | Same diff, opened in the web dashboard for a visual side-by-side view. |
| `bootlabs merge <branch>` | 🎯 | Three-way merge of two Instance trees against their common ancestor. Auto-merges non-conflicting changes (e.g. two different parts added in different places); flags true conflicts (same property edited differently) for manual resolution. |
| `bootlabs lock <path>` | 🧭 | Soft-locks an Instance subtree (e.g. `Workspace.Dungeon.Level3`) so teammates get a warning before editing the same area; synced through the web dashboard, not enforced server-side (a convention, like a "do not disturb" sign). |
| `bootlabs unlock <path>` | 🧭 | Releases a lock. |
| `bootlabs watch` | 🧭 | Runs alongside `rojo serve`; auto-snapshots on a timer or on Studio save, so diffs are always close to current without manual snapshotting. |
| `bootlabs publish` | 🧭 | Wraps the Open Cloud place-publish API so a publish is tied to a specific git commit/snapshot, creating a traceable release history. |
| `bootlabs login` | 🎯 | Authenticates the CLI against the BootLabs web app (for team features, lock sync, hosted diff links). |

## B. Web App (Next.js + Supabase)

### Marketing site
| Feature | Status |
|---|---|
| Landing page: problem statement, how it works, comparison to Rojo/Roblox's own 2027 roadmap item | 🎯 |
| Pricing page (free tier for solo/small teams; paid tier for larger teams — future) | 🧭 |
| Docs site (CLI reference, getting started, FAQ) | 🎯 |
| Changelog | 🧭 |

### Product dashboard (authenticated)
| Feature | Status |
|---|---|
| Sign up / log in (Supabase Auth, GitHub OAuth) | 🎯 |
| Create a team, invite members by email | 🎯 |
| Connect a GitHub repository (stores repo reference, not the code) | 🎯 |
| **Visual diff viewer**: hierarchical tree view of two snapshots side by side, added/removed/changed instances colour-coded, property-level diff on click | 🎯 |
| **Merge request flow**: open a "place merge request" from two branches, comment on specific instances/properties, approve/request changes, merge button that calls the CLI's merge logic server-side | 🧭 |
| Conflict resolution UI: when auto-merge can't resolve a property, show both versions with a pick-one / manual-edit control | 🧭 |
| Activity feed: who changed what instance, when, across snapshots | 🧭 |
| Live lock indicators: see which teammates have soft-locked which subtree right now (Supabase Realtime) | 🧭 |
| API keys / Open Cloud credential management for `bootlabs publish` | 🔭 |
| Team settings, billing (future) | 🔭 |

## C. GitHub integration
| Feature | Status |
|---|---|
| `bootlabs-diff-action` GitHub Action: runs `bootlabs diff` on every PR touching tracked place content, posts a summary comment with counts of added/removed/changed instances and a link to the full visual diff | 🧭 |
| Webhook listener so the dashboard's activity feed updates on push, independent of CI | 🔭 |

## D. v2+ future directions (documented, not started)
These were identified during research as adjacent, valuable, Rojo-ecosystem opportunities. Not part of v1 scope, listed here so the roadmap isn't lost:

| Idea | Why it's interesting |
|---|---|
| **Open Cloud / MCP bridge** | Roblox is exposing Open Cloud as MCP-callable agent tools "Mid 2026" per its own roadmap — a BootLabs bridge that wraps snapshot→diff→merge→publish as agent-callable tools for Cursor/Claude Code would ride ahead of that. |
| **Project scaffolding tool** (`bootlabs create`) | One-command scaffold of a Rojo + Wally + Matter (ECS) + Signals + Fusion + ProfileService starter, since every team currently hand-assembles this stack. |
| **Test/CI layer on `rocale-cli`** | Roblox's new official cloud Luau-execution CLI (`rocale-cli`, 2026) has no testing/reporting layer built on it yet. |

## Explicit non-goals for v1
- BootLabs does **not** replace Rojo's script-syncing — it only handles non-script Instance content.
- BootLabs does **not** modify or fork Rojo's source.
- BootLabs does **not** attempt real-time collaborative editing inside Studio (that's Roblox's own Team Create) — locks are advisory, not enforced.
