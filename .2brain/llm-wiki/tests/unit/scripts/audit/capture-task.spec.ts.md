---
source: tests/unit/scripts/audit/capture-task.spec.ts
source_sha256: 657584ac5cca8cf66090f745fad9fff050a16438b5b64255e943ffcc0e752387
context_sha256: 2b5828374d66f5d6ea8bb339f220eb4085af3abc9350f81ac747b391090c76a8
generated_at: 2026-12-19T12:26:01.098358+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/scripts/audit/capture-task.spec.ts

## Purpose
Vitest unit tests for `scripts/audit/design-manual/scripts/capture-task.ts`, the Node half of `cy.captureDesign()`. They check that screenshot segments are stitched into tiles, that design-shot rows are recorded idempotently, and that the token estimate is computed correctly.

## Key elements
- **`root` / `beforeEach` / `afterEach`**: create a temporary directory with `mkdtempSync` as a scratch repo root for each test. It is removed afterwards.
- **`writePng(name)`**: writes a flat white 390×844 PNG into the scratch root and returns its path.
- **`rowOf(id)`**: builds a minimal `DesignShot` row (cart module, phone viewport, light theme, `en` locale, `first-paint` state, empty tiles, fixed, inputs and headings).
- **`stitchDesignCapture` test**:
  - A single 844px segment gives exactly one tile, 390×844 at `offsetY: 0`. The tile is written to `reports/audit/design-manual/capture/<shotId>/tile-1.png` under the root.
  - Three stacked segments with `pageHeight` 2532 give more than one tile, and no tile is taller than 1560px.
- **`recordDesignShot` test**: records rows `one`, `two`, then `one` again with a changed `caseName`. The file is read back as JSON lines, and the ids come out as `['two', 'one']`. The retried row replaces the original and moves to the end, with `caseName` `'Again'`.
- **`estimatedTokensOf` test**: `estimatedTokensOf(390, 1560)` equals 812, matching width × height / 750 rounded up.

## Relationships
- Imports `stitchDesignCapture`, `recordDesignShot` and `estimatedTokensOf` from `scripts/audit/design-manual/scripts/capture-task.ts`, which is the code under test.
- Imports only the `DesignShot` type from `scripts/audit/design-manual/scripts/manifest.ts`. It uses the type to shape the fixture rows and to type the parsed output.

## Notes
- Every task takes the scratch `root` as its last argument, so the tests write nothing into the real repo.
- The returned tile paths are relative to the root. Tests resolve them with `path.join(root, …)`.
- The 1560px tile-height ceiling and the 750 divisor are checked as observed behavior. The tests do not name them as constants.
