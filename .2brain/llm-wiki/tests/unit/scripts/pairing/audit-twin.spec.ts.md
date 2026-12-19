---
source: tests/unit/scripts/pairing/audit-twin.spec.ts
source_sha256: 52fac99fe88d75af73037e492e6a8586efea07b691f27292e77c2fe4f3f377fc
context_sha256: d0dfd9c180491783156035d9b4b6c90dbb59f46299f2e3662952b68a28fb8480
generated_at: 2026-12-19T12:30:26.039319+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/scripts/pairing/audit-twin.spec.ts

## Purpose
Vitest unit tests for `scripts/pairing/audit-twin.ts`, which checks that the audit rules and tripwire files are identical across two repos (a "twin" pair). The tests run against two temporary repo roots, so no sibling checkout is needed.

## Key elements
- `roots` / `afterEach`: track every temp root created in a case and delete them after each test.
- `makeRoot(overrides)`: creates a temp directory holding every file in `AUDIT_TWIN_FILES`. Each file gets default content `# <file>\n- a rule\n`. An override replaces that content, and a `null` override leaves the file absent. It returns the root path.
- `compareAuditTwin` tests:
  - Identical roots give `[]`.
  - A differing `scripts/audit/RULES.md` or `scripts/audit/check-clean.ts` gives `{ file, status: 'drift' }`.
  - `RULES.md` lines carrying `PER_REPO_MARKER` are ignored when they differ.
  - A file missing from the first root (the sibling) gives `missing-there`. A file missing from the second root (this repo) gives `missing-here`.
- `formatAuditTwinProblems` tests: returns `''` for no problems. Otherwise the message contains `<file>: <status>` lines.

## Relationships
- Imports `AUDIT_TWIN_FILES`, `PER_REPO_MARKER`, `compareAuditTwin` and `formatAuditTwinProblems` from `scripts/pairing/audit-twin.ts`. That file is the only code under test.
- `tests/unit/scripts/mutation/ci/waves.spec.ts` is a neighbor in the graph. This file doesn't import it or share code with it in the visible content.

## Notes
- Argument order matters. The first argument is the sibling repo and the second is this repo, which determines `missing-there` versus `missing-here`.
- The per-repo marker exemption is only tested on `RULES.md` lines.
