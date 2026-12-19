---
source: tests/cross-cutting/viewport-matrix.spec.ts
source_sha256: 478ffed2b26a610e4c396975d6509d81517cb49f9b98bb0a86dd90e753afd5cf
context_sha256: 28ae6622d249669680daeedd79010215008553713c24041ad333e17ea2e297c3
generated_at: 2026-12-19T12:03:44.478491+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/cross-cutting/viewport-matrix.spec.ts

## Purpose
A Vitest guard that keeps device sizes defined in exactly one place, `scripts/e2e/viewports.ts`. It reads source text and fails if any other browser-suite or report file types a size itself. This stops drift, such as a matrix saying 390 wide while a spec says 375. It also checks that `index.html` has an accessible meta viewport. The rationale for the chosen sizes lives in `docs/understand/design-system.md`.

## Key elements
- **`MATRIX_FILE`** — `scripts/e2e/viewports.ts`, the only module allowed to type a size.
- **`SEAM_FILE`** — `tests/support/e2e/apply-viewport.ts`, the only file allowed to call `cy.viewport(`.
- **`THIS_FILE`** — this spec, excluded from scanning because it names the forbidden patterns.
- **`SIZE_LITERAL`** — regex for `width|height|viewportWidth|viewportHeight: <3–4 digits>`.
- **`SIZE_PAIR`** — regex for a `[w, h]` pair on a line naming a device (viewport, phone, tablet, desktop, screen, size). A bare pair is not matched, so status-code pairs like `[403, 404]` are not flagged.
- **`sources(directory)`** — recursively lists `.ts` files as repo-relative paths, skipping `node_modules`.
- **`SCANNED`** — the file set checked:
  - `tests/e2e`
  - `tests/support/e2e`
  - `tests/support/lighthouse`
  - `scripts/e2e`
  - `scripts/lighthouse`
  - each `src/modules/*/tests` file whose path contains `/e2e/`
  - `cypress.config.ts`

  `MATRIX_FILE` and `THIS_FILE` are filtered out. Unit specs are deliberately excluded because sizes there are fixture data.
- **`filesMatching(pattern)`** — returns the scanned files whose contents match a regex.
- **Describe "the viewport matrix"**
  - Sanity check: more than 100 files are scanned, including `tests/support/e2e/a11y-sweep.ts`.
  - No size literals or size pairs outside the matrix.
  - `cy.viewport(` is called only in the seam file.
  - No `REPORT_VIEWPORTS` name appears in `VIEWPORTS`.
- **Describe "the meta viewport (index.html)"**
  - Content includes `width=device-width` and `initial-scale=1`.
  - No `user-scalable=no` or `user-scalable=0`.
  - `maximum-scale` is at least 5, and an absent cap counts as Infinity. The 5 floor comes from axe's `meta-viewport-large` rule and WCAG 1.4.4.

## Relationships
- **`scripts/e2e/viewports.ts`** — imports `VIEWPORTS` and `REPORT_VIEWPORTS` from it to check that the two sets are disjoint. It is also the one file exempt from the scan.
- **`tests/unit/scripts/mutation/ci/waves.spec.ts`** — no direct interaction is visible in this file. The two are related only through the dependency graph.

## Notes
- It uses `process.cwd()` as the repo root, so tests must run from the repo root.
- The checks are regex-based text scans, so they can miss sizes written in other forms, such as variables or other key names.
- The `SCANNED.length > 100` check guards against the scan silently covering too few files.
- The `index.html` meta tag is parsed with a regex. If the tag is missing or formatted differently, `content` is empty and the `width=device-width` and `initial-scale=1` assertions fail.
