# BootLabs — Overview

## What it is
BootLabs is **git-for-Roblox-places**: version control, diffing, and merging for the Roblox content that Rojo deliberately doesn't manage — place layouts, terrain, UI built visually in Studio, models, and meshes. It is a companion to Rojo, not a replacement for it.

## The problem
Rojo solved version control for **scripts** (filesystem ↔ Git ↔ Studio). It explicitly does not solve version control for **binary place/model content** — two builders editing the same place file today have no diff, no merge, no pull request. Roblox's own public Creator Roadmap confirms this gap exists and lists *"Version Control — Branch and merge place files"* as **Early 2027**, not shipped. That is the exact window BootLabs is built to fill.

## Who it's for
Teams of 2+ people already using Rojo + Git + Wally who have hit the wall where non-script content can't be safely collaborated on — the same audience Rojo, Wally, Selene, and Matter already serve.

## Why it's buildable now (not vapourware)
Rojo's own maintainers (`rojo-rbx`) publish the Roblox DOM parsing/serialization logic as **independent, public Rust crates**: `rbx_dom_weak`, `rbx_types`, `rbx_reflection`, `rbx_binary`, `rbx_xml` (the `rbx-dom` project). Rojo itself depends on these exact crates. BootLabs can depend on the same, battle-tested crates to read `.rbxl`/`.rbxlx` files into a typed Instance tree (`WeakDom`) — meaning the hardest part (binary format parsing across hundreds of Instance classes) is **already solved and open source**. BootLabs's job is the diff/merge algorithm and the collaboration UX on top of that tree, not reinventing the parser.

## Relationship to Rojo
BootLabs is a **separate product**, not a fork:
- Rojo is MPL-2.0 (file-level copyleft). BootLabs invokes Rojo's CLI (`rojo build`, `rojo syncback`) as an external process and reads/writes Rojo's own `.project.json` format — no Rojo source is copied or modified, so BootLabs carries **zero license obligations** and can be licensed however we choose.
- BootLabs installs alongside Rojo via the same toolchain manager (Rokit), the same way Wally/Selene/StyLua do today.

## Product shape
1. **CLI** (`bootlabs`) — snapshot, diff, merge, lock, publish. Rust, built on `rbx-dom`.
2. **Web app** — visual diff viewer, merge-request review flow, team/lock management, docs, marketing site. Next.js + Supabase.
3. **GitHub integration** — a GitHub Action that posts a human-readable instance-diff summary on every pull request.

See `01-FEATURES.md` for the full feature list, `02-ARCHITECTURE.md` for the technical design, and `06-ROADMAP.md` for build order.
