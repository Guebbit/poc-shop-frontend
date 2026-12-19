---
source: scripts/audit/check-clean.ts
source_sha256: b78cf0d6ff9ce8448a20213a1fc776fa4a241e06ee95e77c31127db6158ded2d
<<<<<<< HEAD
context_sha256: 6b7e08457cdad9c0f631b538b8a41dc541f9fcdc47327c1343850ad24a36c21b
generated_at: 2026-12-14T09:25:51.344471+00:00
=======
context_sha256: a8ebaebbeca8bf0ca060c9d7efa5ab7d1d64f84b076f2075e0eb1b12eddb85d2
generated_at: 2026-12-19T05:58:23.023425+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# scripts/audit/check-clean.ts

## Purpose
<<<<<<< HEAD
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
=======
The audit "tripwire" (rule 6 of `scripts/audit/RULES.md`). It reports whether an audit wrote anything outside its own run folder. It records a snapshot of each git repo before the audit and compares it with a second snapshot afterwards. It is kept separate from the runner so its unit test can import it without running it.

## Key elements
- `RepoSnapshot`: a record of string-line arrays with the keys `head`, `refs`, `stash`, `status`, `index` and `content`.
- `VIEWS`: the git arguments behind each non-content view. These are `rev-parse HEAD`, `for-each-ref`, `stash list`, `status --porcelain=v2 --ignored` and `ls-files -s`.
- `git(repo, args)`: runs git with `execFileSync`, a 256 MiB output cap and `GIT_OPTIONAL_LOCKS=0`, so `git status` takes no index lock. It returns the non-empty output lines.
- `GUARDED_OUTPUTS`: pathspecs for gitignored outputs that an audit must not rewrite. They include `openapi.yaml`, `asyncapi*.yaml`, `*.generated.ts` files, `contracts/rest.generated`, `reports`, `tmp/reports` and `.work`.
- `hashContent(repo)`: emits `<sha256> <path>` rows for the guarded ignored files, every untracked file and every tracked-modified file. A missing file is hashed as `missing`. This catches a second edit to a file that was already dirty.
- `snapshotRepo(repo)`: builds a full `RepoSnapshot`. Exported.
- `diffSnapshots(before, after, folder)`: returns `- view: line` and `+ view: line` rows for lines present in only one snapshot. It drops rows that refer to the run folder. Exported.
- `isInsideRunFolder`: matches an entry equal to the folder, or a parent or child path of it.
- `snapshotFile(runFolder, root)`: returns `.tripwire.<basename>-<8-char sha256 of root path>.json` inside the run folder. Exported.
- `parseArguments` and `main(argv)`: `main` is the entry point and is exported. It takes `snapshot` or `compare`, a run folder, and repeated `--repo <path>` flags. The current directory (`.`) is always included as a repo.

## Relationships
- `scripts/audit/run-check-clean.ts`: the CLI wrapper that runs `main`. The usage and exit codes are documented there.
- `scripts/git-base.ts`: supplies `gitEnvironment()`, which is merged into the environment of every git call.
- `tests/unit/scripts/audit/check-clean.spec.ts`: unit test that imports the exports of this file.

## Notes
- Exit codes from `main`: `0` when the snapshot was taken or the compare is clean, `1` when the compare found changes, and `2` for bad usage. Usage is bad when the mode is invalid or the run folder is missing, which resolves to the current directory.
- The snapshot file name includes a path hash because the backend and frontend worktrees of one slot share a directory name (`slot-4`) and would otherwise overwrite each other's snapshot.
- `status --ignored` reports an ignored folder as a single entry, so changes inside it are invisible to git. That is why the guarded outputs are hashed by content.
- `compare` reports a repo as `no snapshot, run snapshot first` when its snapshot file is missing. That counts as a change, so the exit code is 1.
- The comment says the `GUARDED_OUTPUTS` list is shared by "twin copies of this file" in two repos. A path that a repo lacks matches nothing.
>>>>>>> core
