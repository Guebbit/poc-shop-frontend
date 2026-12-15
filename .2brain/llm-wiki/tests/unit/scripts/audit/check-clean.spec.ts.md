---
source: tests/unit/scripts/audit/check-clean.spec.ts
source_sha256: 9d8a23c64418a52fa9ff67922dfeae6a5fe8b5ca59473bdb20f53127a41fd884
context_sha256: dd4508e844a4e74d2de19c944ddff21cb1812e19841b8f9581b406631ddef171
generated_at: 2026-12-14T14:55:41.259493+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/scripts/audit/check-clean.spec.ts

## Purpose
Vitest spec for `scripts/audit/check-clean.ts`, the tripwire that detects whether an audit run wrote anything outside its own report folder. Each case builds a real temporary git repo, so the git views being snapshotted (working tree, refs, HEAD, stash) are genuine rather than mocked.

## Key elements
- `RUN` — constant run folder (`tmp/reports/audit-2026-01-01-0000/spec-drift`) that is the only allowed write location.
- `repo` — path of the temp repo, recreated in `beforeEach` and removed in `afterEach`.
- `git(...args)` — runs git in the temp repo with a fixed user name/email and `gitEnvironment()`.
- `write(file, text)` — writes a file in the repo, creating parent folders.
- `reportAfter(change)` — takes `snapshotRepo`, runs the change, takes a second snapshot, and returns `diffSnapshots(before, after, RUN)` rows.
- Setup: `git init -b main`, a `.gitignore` covering `tmp/`, `openapi.yaml`, `*.generated.ts`, `node_modules/`, plus one committed fixture file in the temp repo.

Cases covered:
- **Not flagged:** no change; writes inside the run folder; edits inside other ignored folders (`node_modules`).
- **Flagged:** edits to tracked files; new untracked files; a new branch (`refs/heads/sneaky`); a new commit (row starting `+ head:`); a stash (row starting `+ stash:`); rewritten gitignored outputs (`openapi.yaml` and a `*.generated.ts` file under a `src` folder in the temp repo); a second edit to an already-dirty tracked file or to an untracked file; changes to another run folder under `tmp/reports`.
- `snapshotFile('run', '/be/slot-4')` and `snapshotFile('run', '/fe/slot-4')` must differ, so repos with the same directory name don't share a snapshot.

## Relationships
- Imports `snapshotRepo`, `diffSnapshots`, and `snapshotFile` from `scripts/audit/check-clean.ts`, the unit under test.
- Imports `gitEnvironment` from `scripts/git-base.ts` and uses it as the env for every git call in the temp repo.

## Notes
- Assertions on content mostly check that the path appears in the joined output (`toContain`), not the exact row format. Only the `+ head:` and `+ stash:` prefixes are asserted more precisely.
- Because `tmp/` is gitignored, the tests show that the tripwire inspects the report root specially even though it is ignored, while other ignored folders are skipped.
- Gitignored generated files (`openapi.yaml`, `*.generated.ts`) are explicitly tracked as exceptions to the ignore rules.
