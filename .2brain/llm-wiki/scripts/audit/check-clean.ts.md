---
source: scripts/audit/check-clean.ts
source_sha256: b78cf0d6ff9ce8448a20213a1fc776fa4a241e06ee95e77c31127db6158ded2d
context_sha256: 882f0382917628944e85850fc0cceec67be2ac6a0eb0cd519f91bcbdc7c05e9d
generated_at: 2026-12-19T10:45:34.411745+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/audit/check-clean.ts

## Purpose
The audit "tripwire" (rule 6 of `scripts/audit/RULES.md`). It detects whether an audit wrote anything outside its own run folder. It takes a snapshot of one or more git repos before the audit and compares it afterwards. The logic lives apart from the CLI wrapper (`run-check-clean.ts`) so the unit test can import it without running it.

## Key elements
- `RepoSnapshot`: a record of six views (`head`, `refs`, `stash`, `status`, `index`, `content`). Each view is a `string[]` with one entry per line.
- `VIEWS`: the git arguments for each view except `content`:
  - `rev-parse HEAD`
  - `for-each-ref`
  - `stash list`
  - `status --porcelain=v2 --ignored`
  - `ls-files -s`
- `git(repo, args)` (internal): runs git with `GIT_OPTIONAL_LOCKS=0` so the check never takes the index lock. It uses a 256 MiB output buffer and returns the non-empty lines.
- `GUARDED_OUTPUTS`: pathspecs for gitignored generated outputs: `openapi.yaml`, `asyncapi*.yaml`, `*.generated.ts` files, `contracts/rest.generated`, `reports`, `tmp/reports` and `.work`. Content is hashed for these because `status --ignored` shows an ignored folder as one entry.
- `hashContent(repo)` (internal): produces `<sha256> <path>` rows for the guarded ignored outputs, all untracked files and all modified tracked files. A missing file is hashed as `missing`. It catches a second edit to an already-dirty file.
- `snapshotRepo(repo)` (exported): builds a full `RepoSnapshot`.
- `diffSnapshots(before, after, folder)` (exported): returns `- view: line` and `+ view: line` rows for lines present in only one snapshot. It drops rows that fall inside the run folder, using `isInsideRunFolder`.
- `snapshotFile(runFolder, root)` (exported): returns the path `.tripwire.<basename>-<8-char sha256 of root>.json` inside the run folder.
- `main(argv)` (exported): handles `snapshot|compare <run-folder> [--repo <path>...]` and returns the exit code.

## Relationships
- `scripts/audit/run-check-clean.ts` is the runnable entry point that calls `main`.
- `scripts/git-base.ts` provides `gitEnvironment()`, which supplies the base environment for every git call.
- `tests/unit/scripts/audit/check-clean.spec.ts` unit-tests this module's exports.
- The other listed neighbors (`scripts/lighthouse/summary.ts`, `src/modules/shop-tasks/tests/notices.spec.ts`, `src/ui/organisms/FormCard.vue`, `tests/unit/scripts/mutation/ci/waves.spec.ts`) have no visible interaction in this file.

## Notes
- Exit codes: `0` for a snapshot taken or a clean compare, `1` when something changed, `2` for a usage error. The usage error covers a bad mode or a missing run folder, which resolves to the current directory.
- The current directory `.` is always included as a repo. `--repo` adds more.
- The snapshot filename includes a hash of the repo path because two worktrees can share a basename (for example `slot-4`) and would otherwise overwrite each other's snapshot.
- `compare` without a prior snapshot reports `no snapshot, run snapshot first`. That counts as a change, so the exit code is 1.
- The comment says the same file exists as a "twin" in a second repo. `GUARDED_OUTPUTS` is shared, and a path a repo lacks matches nothing.
- `isInsideRunFolder` checks the last space-separated token of each row. Parent and child paths of the run folder both match.
- Changes inside an ignored folder that is not in `GUARDED_OUTPUTS` are not seen.
