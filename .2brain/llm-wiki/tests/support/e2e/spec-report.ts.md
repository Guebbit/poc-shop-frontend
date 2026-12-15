---
source: tests/support/e2e/spec-report.ts
source_sha256: 2911b0768f7d75f61d1cb10a8aeab7d5a870c7e9494c111f19f2e51b802afe0e
context_sha256: a7c4b04c5f1e6d488844099b6912dbc4e9b64e01cca43e7e58a26f6147f68710
generated_at: 2026-12-14T14:29:05.801144+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/support/e2e/spec-report.ts

## Purpose
Read-merge-write helper for per-spec JSON report files. Each Cypress spec gets one file, with one entry per audited state keyed by its label. Re-running a test (a retry) overwrites its own entry instead of appending a duplicate. CI shards run separate specs, so no two processes write the same file.

## Key elements
- `specSafeName(spec)`: turns a spec path into a filename-safe slug. It strips a trailing `.ts` and replaces runs of non-alphanumeric characters with `-`. For example, `src/modules/users/tests/e2e/a11y.cy.ts` becomes `src-modules-users-tests-e2e-a11y-cy`.
- `recordSpecEntry(directory, spec, context, entry, suffix = '')`: the main export.
  - It creates `directory` if needed and writes `<directory>/<safeName><suffix>.json`.
  - It reads the existing report, sets `entries[context] = entry`, and writes the file back as pretty-printed JSON with a trailing newline.
  - It returns the absolute file path.
  - `suffix` (such as `.layout`) keeps a second report for the same spec next to the first.
- `readReport` (internal): parses the existing file. If the file is missing or unreadable, it returns a fresh `{ spec, entries: {} }`.
- `SpecReport` (internal interface): `{ spec: string; entries: Record<string, unknown> }`.

## Relationships
- `a11y-task.ts` and `touch-task.ts` are named in the module doc as the shared users of this helper.
- `layout-task.ts` is also a graph neighbor. The `.layout` suffix example in the docs suggests a second report per spec, but the file itself does not say which task uses it.

## Notes
- The function returns the file path because a Cypress task must return something serialisable. Returning `undefined` makes Cypress fail the command.
- A corrupt or half-written file, such as one left by a crashed run, is silently discarded. Its previous entries are lost, and only the entry being recorded is kept.
- The `spec` argument is expected to be `Cypress.spec.relative`.
- The read, merge and write steps are not locked. This is safe only because each spec's file is written by a single process.
