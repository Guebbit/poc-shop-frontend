---
source: tests/cross-cutting/viewport-matrix.spec.ts
source_sha256: 478ffed2b26a610e4c396975d6509d81517cb49f9b98bb0a86dd90e753afd5cf
<<<<<<< HEAD
context_sha256: 3ba3808449f5035ab4023d423fad14ace037a41e609c22c51f1db3c499443ff6
generated_at: 2026-12-14T13:41:52.867272+00:00
=======
context_sha256: 28ae6622d249669680daeedd79010215008553713c24041ad333e17ea2e297c3
generated_at: 2026-12-19T06:28:32.029349+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# tests/cross-cutting/viewport-matrix.spec.ts

## Purpose
<<<<<<< HEAD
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
=======
A Vitest guard that keeps device sizes defined in exactly one module, `scripts/e2e/viewports.ts`. It reads source files as text and fails if a size is typed anywhere else, because duplicated sizes drift (for example 390 in the matrix and 375 in a spec), so a layout bug at one size goes unseen. It also checks the `index.html` meta viewport for zoom accessibility. The rationale for the sizes lives in `docs/understand/design-system.md`.

## Key elements
- `MATRIX_FILE`, `SEAM_FILE`, `THIS_FILE`: the allowed locations. The matrix file may type sizes, `tests/support/e2e/apply-viewport.ts` may call `cy.viewport`, and this spec is excluded from scanning because it names the forbidden patterns.
- `SIZE_LITERAL`: regex for `width`/`height`/`viewportWidth`/`viewportHeight` followed by a 3–4 digit number.
- `SIZE_PAIR`: regex for a `[w, h]` pair on a line that names a device (viewport, phone, tablet, desktop, screen or size). A bare pair is not enough, since `[403, 404]` is a pair of status codes.
- `sources(directory)`: recursively lists `.ts` files as repo-relative paths and skips `node_modules`.
- `SCANNED`: the files checked. It covers `tests/e2e`, `tests/support/e2e`, `tests/support/lighthouse`, `scripts/e2e`, `scripts/lighthouse`, each module's `src/modules/*/tests/**/e2e/` files and `cypress.config.ts`. The matrix file and this spec are filtered out. Unit specs are deliberately excluded because sizes there are fixture data.
- `filesMatching(pattern)`: returns the scanned files whose text matches a regex.
- Describe block "the viewport matrix":
  - Checks that `SCANNED` has more than 100 files and includes `tests/support/e2e/a11y-sweep.ts`, so the other checks cannot pass vacuously.
  - Checks that no scanned file matches `SIZE_LITERAL` or `SIZE_PAIR`.
  - Checks that `cy.viewport(` appears in no scanned file other than the seam file.
  - Checks that no name in `REPORT_VIEWPORTS` is also in `VIEWPORTS`.
- Describe block "the meta viewport (index.html)":
  - Checks the tag has `width=device-width` and `initial-scale=1`.
  - Checks it has no `user-scalable=no` or `user-scalable=0`.
  - Checks `maximum-scale` is at least 5, with a missing value treated as unlimited. The comment ties this to axe's `meta-viewport-large` rule and WCAG 1.4.4.

## Relationships
- `scripts/e2e/viewports.ts`: the single source of truth. This spec imports `VIEWPORTS` and `REPORT_VIEWPORTS` from it, exempts it from scanning, and asserts the two sets of names stay disjoint.
- `tests/unit/scripts/mutation/ci/waves.spec.ts`: no interaction is visible in this file. The `tests/unit` tree is not in `SCANNED`.

## Notes
- The scans are regex checks on raw text, not AST checks, so they can miss unusual formatting and could match inside comments or strings.
- The tests assume they run from the repo root, since `ROOT` is `process.cwd()`.
- `readdirSync` on `src/modules` and the per-module `tests` directories means a missing directory would throw at load time, not fail an assertion.
>>>>>>> core
