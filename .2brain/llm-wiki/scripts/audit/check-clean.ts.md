---
source: scripts/audit/check-clean.ts
source_sha256: b78cf0d6ff9ce8448a20213a1fc776fa4a241e06ee95e77c31127db6158ded2d
context_sha256: 6b7e08457cdad9c0f631b538b8a41dc541f9fcdc47327c1343850ad24a36c21b
generated_at: 2026-12-14T09:25:51.344471+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/audit/check-clean.ts

## Purpose
The audit "tripwire" (rule 6 of `scripts/audit/RULES.md`): it detects whether an audit wrote anything outside its own run/report folder. It takes a git-and-content snapshot of one or more repos before the audit and compares it afterwards. The logic lives here, apart from the CLI wrapper, so the unit test can import it without running it.

## Key elements
- `RepoSnapshot` – type with six string-array views: `head`, `refs`, `stash`, `status`, `index`, `content`.
- `snapshotRepo(repo)` – records the git views (`rev-parse HEAD`, `for-each-ref`, `stash list`, `status --porcelain=v2 --ignored`, `ls-files -s`) plus content hashes.
- `diffSnapshots(before, after, folder)` – returns `- view: line` / `+ view: line` rows for lines present in only one snapshot, excluding anything inside the run folder.
- `snapshotFile(runFolder, root)` – path of the snapshot JSON inside the run folder: `.tripwire.<basename>-<8-char sha256 of root path>.json`.
- `main(argv)` – entry point. Modes are `snapshot` and `compare`, with `<run-folder>` and optional repeated `--repo <path>` arguments; the current directory (`.`) is always included. Returns the exit code.
- Internal helpers:
  - `git` – runs git with a 256 MiB buffer and `GIT_OPTIONAL_LOCKS=0`.
  - `hashContent` – emits `<sha256> <path>` rows.
  - `GUARDED_OUTPUTS` – the guarded gitignored paths.
  - `isInsideRunFolder`, `repoRoot` and `parseArguments`.

## Relationships
- `scripts/audit/run-check-clean.ts` – the CLI entry. The module doc points there for usage and exit codes, and it presumably calls `main`.
- `scripts/git-base.ts` – supplies `gitEnvironment()`, which is spread into the env of every git call.
- `tests/unit/scripts/audit/check-clean.spec.ts` – the unit test that imports the exports from this file.
- `scripts/lighthouse/summary.ts`, `src/modules/shop-tasks/tests/notices.spec.ts` and `src/ui/organisms/FormCard.vue` – no direct interaction is visible in this file.

## Notes
- Exit codes from `main`: `0` for a clean compare or a snapshot taken, `1` for changes or a missing snapshot, `2` for a usage error.
- The check is meant to write nothing. `GIT_OPTIONAL_LOCKS=0` stops `git status` from taking the index lock.
- `status --ignored` reports an ignored folder as one entry, so changes inside it are invisible to git. `GUARDED_OUTPUTS` (`openapi.yaml`, `asyncapi*.yaml`, generated `.ts` files, `contracts/rest.generated`, `reports`, `tmp/reports`, `.work`) is therefore content-hashed.
- Content hashing also covers every untracked file and every tracked file modified since the index. A second edit to an already-dirty file changes the hash and so is detected.
- The snapshot filename includes a hash of the full repo path because the backend and frontend worktrees of one slot share a basename (e.g. `slot-4`) and would otherwise overwrite each other's snapshot.
- `isInsideRunFolder` takes the last space-separated token of a row as the path. Rows that fall under, or are parents of, the run folder are ignored.
- The same `GUARDED_OUTPUTS` list is shared by both repos (the twin copies of this file are identical). A path that a repo lacks matches nothing.
