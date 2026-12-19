---
source: tests/unit/scripts/ci/known-until.spec.ts
generated_at: 2026-12-19T12:26:57.436746+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/scripts/ci/known-until.spec.ts

## Purpose
Vitest unit tests for `scripts/ci/known-until.ts`. They pin down which written-down expiry dates the script reads from text, and when a date produces a warning or a failure.

## Key elements
- **`describe('expiriesIn')`**: one test with two assertions. `expiriesIn(name, text)` is called with a file name and its contents.
  - For a markdown-style page, it extracts a `Review by: <date>` line and the rows of any table whose header includes a `Review by` column. Each row is labeled `<name>: <first cell>`, with backticks stripped, e.g. `page.md: vite 5.4` (`page.md` is just a sample name used in the test). A table with no `Review by` column is ignored.
  - For YAML-style text, it extracts a `# known-until: <date>` comment, labeled `<name>: known-until` (the test uses the sample name `known.yaml`).
  - Results are `{ label, date }` objects in document order.
- **`at(date)`**: local helper that builds a single-entry expiry list `[{ label: 'f: x', date }]`.
- **`describe('judgeExpiries')`**: calls `judgeExpiries(expiries, today)` with today fixed at `'2026-12-31'`. It checks four cases:
  - 15 or more days ahead (`2027-01-15`): no warnings and no failures.
  - 14 days ahead (`2027-01-14`), or the day itself: one warning, e.g. `f: x: expires on 2027-01-14 (14 days).`
  - The day after the date (`2026-12-30`): a failure, `f: x: expired on 2026-12-30. Fix it, or renew the date on purpose.`
  - A non-date value (`soon`): a failure, `f: x: "soon" is not a YYYY-MM-DD date`.

## Relationships
- Imports `expiriesIn` and `judgeExpiries` from `scripts/ci/known-until.ts`, the only module under test.
- `src/modules/cart/domain/merge-report.ts`, `tests/cross-cutting/design-tokens.spec.ts` and `tests/unit/ui/legal-placeholder.spec.ts` are not imported or referenced here. Nothing in this file shows how they relate to it.

## Notes
- The warning window is inclusive: 14 days ahead and 0 days ahead both warn.
- An expiry date is still valid on its own day. It only fails on the day after.
- `judgeExpiries` takes "today" as a parameter, so the tests don't depend on the real clock.
- A malformed date fails instead of being silently skipped.
- The file names passed to `expiriesIn` are in-memory strings only. The tests don't read any file from disk.
