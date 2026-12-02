# BootLabs CLI — Command Reference (spec)

Installed via Rokit alongside Rojo:
```toml
# rokit.toml
[tools]
rojo = "rojo-rbx/rojo@7.7.1"
bootlabs = "bootlabs/bootlabs-cli@0.1.0"
```

## `bootlabs init`
Initialises BootLabs in a directory that already has a `default.project.json` (a Rojo project).
- Writes `bootlabs.toml` (which services/paths to track, exclusions).
- Creates a `.bootlabs/` directory for snapshot history (git-tracked).
- Detects and validates that `rojo` is installed and on `PATH`.

**Flags:** `--track <path>` (repeatable, defaults to tracking the whole place).

## `bootlabs snapshot`
1. Runs `rojo build -o .bootlabs/tmp.rbxl` (or uses an already-open Studio session via `rojo syncback`, if configured).
2. Parses the place file with `rbx_binary`/`rbx_xml` into a `WeakDom`.
3. Serialises the tracked subtrees into `.bootlabs/snapshot/` as one text file per Instance, in a stable, sorted format.
4. Leaves the result staged for the user's normal `git add`/`git commit`.

**Flags:** `--message <msg>` (adds a BootLabs-level note stored alongside the snapshot, independent of the git commit message).

## `bootlabs status`
Compares the current Studio-synced state (via a quick `rojo syncback` to a temp file) against the last committed snapshot, printing a short added/removed/changed summary. Does not write anything.

## `bootlabs diff <rev-a> [<rev-b>]`
Diffs the snapshot at `<rev-a>` against `<rev-b>` (defaults to the working tree if omitted). Output:
```
~ Workspace.Lobby.SpawnPad (Part)
  - Position: (12, 4, 8) → (12, 4.5, 8)
  - BrickColor: "Bright red" → "Really red"
+ Workspace.Lobby.NewDecoration (Model) [12 children]
- Workspace.OldArea (Folder) [4 children]
```

**Flags:** `--open` (upload the diff and open it in the web dashboard), `--json` (machine-readable output for CI).

## `bootlabs merge <branch>`
Finds the common-ancestor snapshot of the current branch and `<branch>`, three-way-merges both sides' changes, and either:
- Applies the merged result to the working Rojo project automatically (no conflicts), or
- Writes a `.bootlabs/conflicts/` report and exits non-zero (conflicts present) for manual resolution (in the CLI or the web dashboard).

**Flags:** `--abort`, `--continue` (after manually resolving conflicts).

## `bootlabs lock <path>` / `bootlabs unlock <path>`
Advisory, not enforced: records in the team's BootLabs account (requires `bootlabs login`) that a path is being worked on, visible to teammates in the CLI (`bootlabs status`) and the web dashboard.

## `bootlabs login`
OAuth device-code flow against the BootLabs web app, for team features (locks, hosted diffs, merge requests).

## `bootlabs publish` *(v1.x)*
Calls Open Cloud's place-versions endpoint to publish the current build, tagging the resulting Roblox place version with the git commit SHA for traceability.
