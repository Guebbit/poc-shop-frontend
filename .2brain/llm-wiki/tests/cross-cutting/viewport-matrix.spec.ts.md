---
source: tests/cross-cutting/viewport-matrix.spec.ts
source_sha256: 478ffed2b26a610e4c396975d6509d81517cb49f9b98bb0a86dd90e753afd5cf
context_sha256: 3ba3808449f5035ab4023d423fad14ace037a41e609c22c51f1db3c499443ff6
generated_at: 2026-12-14T13:41:52.867272+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/cross-cutting/viewport-matrix.spec.ts

## Purpose
A Vitest guard that keeps device sizes defined in one place, `scripts/e2e/viewports.ts`. It scans browser-suite and report-tool source for hand-typed sizes and for direct `cy.viewport(` calls, so a size can't drift between the matrix and individual specs. It also checks that `index.html`'s meta viewport allows zooming.

## Key elements
- `SIZE_LITERAL`: regex for `width`, `height`, `viewportWidth` or `viewportHeight` followed by a 3–4 digit number.
- `SIZE_PAIR`: regex for a `[w, h]` pair on a line that names a device (viewport, phone, tablet, desktop, screen or size). A bare pair is not enough, because status-code pairs like `[403, 404]` would match.
- `sources(directory)`: recursively lists `.ts` files as repo-relative paths and skips `node_modules`.
- `SCANNED`: the files checked. It covers `tests/e2e`, `tests/support/e2e`, `tests/support/lighthouse`, `scripts/e2e`, `scripts/lighthouse`, each module's `src/modules/*/tests/**/e2e/` files and `cypress.config.ts`. The matrix file and this spec are excluded.
- `filesMatching(pattern)`: returns the scanned files whose text matches the pattern.
- `describe('the viewport matrix')`:
  - The scan is non-vacuous: more than 100 files, including `tests/support/e2e/a11y-sweep.ts`.
  - No file typed a size literal or pair.
  - `cy.viewport(` appears in only one permitted file, defined by `SEAM_FILE`.
  - No name in `REPORT_VIEWPORTS` is also in `VIEWPORTS`.
- `describe('the meta viewport (index.html)')`:
  - The content includes `width=device-width` and `initial-scale=1`.
  - It has no `user-scalable=no` or `user-scalable=0`.
  - `maximum-scale` is at least 5, and a missing value counts as unlimited. The comment ties this to axe's `meta-viewport-large` rule and WCAG 1.4.4.

## Relationships
- Imports `VIEWPORTS` and `REPORT_VIEWPORTS` from `scripts/e2e/viewports.ts`. That module is the only place allowed to type sizes (`MATRIX_FILE`), and the spec excludes it from scanning.
- Checks the matrix's own shape: report-only sizes must stay out of the swept `VIEWPORTS`.

## Notes
- The spec excludes itself from the scan because it contains the forbidden patterns.
- Unit specs are not scanned, since a size there is fixture data rather than a device.
- It uses `process.cwd()` as the repo root, so tests must run from the repo root.
- The checks are regex-based, so the patterns only catch the forms they describe.
