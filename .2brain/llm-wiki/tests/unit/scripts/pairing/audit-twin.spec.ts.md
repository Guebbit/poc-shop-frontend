---
source: tests/unit/scripts/pairing/audit-twin.spec.ts
source_sha256: 52fac99fe88d75af73037e492e6a8586efea07b691f27292e77c2fe4f3f377fc
<<<<<<< HEAD
context_sha256: 503f912374d9e7b7e14d0f448f01874c5c941c1bfc5dcec34321ab3b54cdc85f
generated_at: 2026-12-14T15:06:02.374238+00:00
=======
context_sha256: d0dfd9c180491783156035d9b4b6c90dbb59f46299f2e3662952b68a28fb8480
generated_at: 2026-12-19T06:45:54.530244+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# tests/unit/scripts/pairing/audit-twin.spec.ts

## Purpose
<<<<<<< HEAD
Vitest unit tests for `scripts/pairing/audit-twin.ts`, which checks that the audit rules and tripwire files are identical across two sibling repos. The tests run against two temporary repo roots, so no real sibling checkout is needed.

## Key elements
- `roots` – module-level list of temp directories created during a case. `afterEach` removes each one with `rmSync` and resets the list.
- `makeRoot(overrides)` – creates a temp root in the OS tmpdir containing every file in `AUDIT_TWIN_FILES`. The default content of each file is `# <file>\n- a rule\n`. An override replaces a file's content, and a `null` override leaves the file out. It returns the root path.
- `describe('compareAuditTwin')` cases:
  - Identical roots give `[]`.
  - A differing `scripts/audit/RULES.md` gives `{ file, status: 'drift' }`.
  - A differing `scripts/audit/check-clean.ts` also gives `'drift'`.
  - A `RULES.md` line carrying `PER_REPO_MARKER` is ignored when it differs between the roots.
  - A file absent on one side gives `'missing-there'` or `'missing-here'`.
- `describe('formatAuditTwinProblems')` cases: an empty problem list gives `''`. A non-empty list gives a message containing `<file>: <status>`.

## Relationships
Imports `AUDIT_TWIN_FILES`, `PER_REPO_MARKER`, `compareAuditTwin` and `formatAuditTwinProblems` from `scripts/pairing/audit-twin.ts`. It is the only test of those exports in the visible content.

## Notes
- Argument order matters for missing files. The first argument is the sibling repo and the second is this repo. A file missing from the first gives `missing-there`, and one missing from the second gives `missing-here`.
- The per-repo marker exemption is tested only for `RULES.md` lines. No test checks it against `check-clean.ts`.
- `formatAuditTwinProblems` is passed `'/x'` as its second argument, and the tests don't assert how it is used.
=======
Vitest unit tests for `scripts/pairing/audit-twin.ts`. That module checks that the audit rules and the tripwire files are identical in two sibling repos. The tests run against two temporary repo roots, so they need no real sibling checkout.

## Key elements
- `roots` / `afterEach`: collects every temp root a case creates and deletes them all after each test.
- `makeRoot(overrides)`: creates a temp directory holding every file in `AUDIT_TWIN_FILES`. Each file defaults to `# <file>\n- a rule\n`. An override replaces a file's content, and a `null` override leaves the file out. It returns the root path.
- `describe('compareAuditTwin')` cases:
  - Identical roots give `[]`.
  - A differing `scripts/audit/RULES.md` gives `{ file, status: 'drift' }`.
  - A differing `scripts/audit/check-clean.ts` gives the same `drift` result.
  - `RULES.md` lines that carry `PER_REPO_MARKER` are ignored when they differ.
  - A file missing from either side is reported as `missing-there` or `missing-here`.
- `describe('formatAuditTwinProblems')` cases:
  - An empty problem list gives `''`.
  - Each problem is rendered with its file and status, for example `scripts/audit/RULES.md: drift`.

## Relationships
- Imports `AUDIT_TWIN_FILES`, `PER_REPO_MARKER`, `compareAuditTwin` and `formatAuditTwinProblems` from `scripts/pairing/audit-twin.ts`, which is the code under test.
- `tests/unit/scripts/mutation/ci/waves.spec.ts` is a graph neighbor. This file doesn't import it or reference it in any visible way.

## Notes
- The argument order of `compareAuditTwin` matters. The first argument is the sibling repo and the second is this repo. If the file is missing from the first, the status is `missing-there`. If it is missing from the second, the status is `missing-here`.
- The marker-ignoring test only covers `RULES.md`. The `check-clean.ts` test only covers plain drift.
>>>>>>> core
