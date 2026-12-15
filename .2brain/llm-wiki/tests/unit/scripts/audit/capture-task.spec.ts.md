---
source: tests/unit/scripts/audit/capture-task.spec.ts
generated_at: 2026-12-14T14:55:28.932149+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/scripts/audit/capture-task.spec.ts

## Purpose
Vitest unit tests for `scripts/audit/design-manual/scripts/capture-task.ts`, the Node half of `cy.captureDesign()`. They cover stitching screenshot segments into tiles, recording manifest rows, and estimating image token cost. All file output goes to a temporary scratch root.

## Key elements
- **`root` / `beforeEach` / `afterEach`**: create a temp directory (`capture-task-` prefix) before each test and remove it afterwards.
- **`writePng(name)`**: writes a flat white 390×844 PNG into the scratch root and returns its path.
- **`rowOf(id)`**: builds a minimal `DesignShot` row (cart module, phone viewport, light theme, `en` locale, `first-paint` state, empty `tiles`/`fixed`/`inputs`/`headings`).
- **`stitchDesignCapture` tests**:
  - A page that fits in one 844px segment yields exactly one tile (390×844, `offsetY` 0).
  - That tile's returned `path` is a root-relative `reports/audit/design-manual/capture/a--phone--light/tile-1.png`, which the tests read back from the scratch root (not a file in the repository). It is a readable PNG with height 844.
  - A tall page (three segments, `pageHeight` 2532) yields more than one tile, none taller than 1560px.
- **`recordDesignShot` test**: records rows for spec `cart` and returns the file path. Writing `one`, then `two`, then a retried `one` with `caseName: 'Again'` leaves the file as JSON lines in the order `['two', 'one']`. The retried row replaces the original by `id` and moves to the end.
- **`estimatedTokensOf` test**: `estimatedTokensOf(390, 1560)` is 812, matching width × height / 750 rounded up.

## Relationships
- Imports `stitchDesignCapture`, `recordDesignShot` and `estimatedTokensOf` from `scripts/audit/design-manual/scripts/capture-task.ts`, the module under test.
- Imports the `DesignShot` type from `scripts/audit/design-manual/scripts/manifest.ts` and uses it to type the row fixtures and the parsed JSONL output.

## Notes
- Both `stitchDesignCapture` and `recordDesignShot` take the repo root as an explicit last argument, so the tests never write into the real `reports/` directory.
- The tile height limit asserted here is 1560, and the same number is used in the token estimate test.
- The manifest file is read back as newline-delimited JSON.
