# BootLabs — Database Schema (Supabase / Postgres)

Mirrors the quality bar of the previous project: proper relationships, RLS on every table, no content crammed into a single JSON blob.

## Tables

### `teams`
| Column | Type | Notes |
|---|---|---|
| id | uuid pk | |
| name | text | |
| slug | text unique | |
| created_at | timestamptz | |

### `team_members`
| Column | Type | Notes |
|---|---|---|
| team_id | uuid fk → teams | |
| user_id | uuid fk → auth.users | |
| role | text | `owner` \| `member` |
| (team_id, user_id) | pk | |

### `projects`
| Column | Type | Notes |
|---|---|---|
| id | uuid pk | |
| team_id | uuid fk → teams | |
| name | text | |
| github_repo | text | `owner/repo`, metadata only — never stores source |
| default_branch | text | |
| created_at | timestamptz | |

### `snapshots`
| Column | Type | Notes |
|---|---|---|
| id | uuid pk | |
| project_id | uuid fk → projects | |
| git_sha | text | the commit this snapshot corresponds to |
| branch | text | |
| instance_count | int | summary stat for list views |
| created_by | uuid fk → auth.users | |
| created_at | timestamptz | |

### `diffs`
| Column | Type | Notes |
|---|---|---|
| id | uuid pk | |
| project_id | uuid fk → projects | |
| snapshot_a_id | uuid fk → snapshots | |
| snapshot_b_id | uuid fk → snapshots, nullable | null = working tree |
| payload | jsonb | the structured diff (added/removed/changed instances) uploaded by the CLI |
| added_count / removed_count / changed_count | int | denormalised for fast list rendering |
| created_at | timestamptz | |

### `merge_requests` *(v1.x)*
| Column | Type | Notes |
|---|---|---|
| id | uuid pk | |
| project_id | uuid fk → projects | |
| diff_id | uuid fk → diffs | |
| source_branch / target_branch | text | |
| title | text | |
| status | text | `open` \| `merged` \| `closed` |
| created_by | uuid fk → auth.users | |
| created_at | timestamptz | |

### `merge_comments` *(v1.x)*
| Column | Type | Notes |
|---|---|---|
| id | uuid pk | |
| merge_request_id | uuid fk → merge_requests | |
| instance_path | text, nullable | which instance the comment is anchored to, if any |
| author_id | uuid fk → auth.users | |
| body | text | |
| created_at | timestamptz | |

### `locks` *(v1.x)*
| Column | Type | Notes |
|---|---|---|
| id | uuid pk | |
| project_id | uuid fk → projects | |
| instance_path | text | |
| locked_by | uuid fk → auth.users | |
| note | text, nullable | |
| created_at | timestamptz | |

## RLS policy shape
- All tables scoped by team membership: a user can only read/write rows for `projects`/`snapshots`/`diffs`/etc. where they're a member of the owning `team`.
- `team_members` writable only by a team's `owner` role (inviting/removing members).
- No table is world-readable (unlike JamLearn's public curriculum) — BootLabs data is private team data by default.

## What's deliberately NOT stored in the database
- No Roblox place file content or source code — only structural diff summaries (instance names, paths, property values of what changed, not full game content).
- No GitHub source code — only the `owner/repo` reference and commit SHAs, used to link back to GitHub itself.
