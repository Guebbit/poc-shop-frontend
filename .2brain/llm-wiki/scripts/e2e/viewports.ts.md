---
source: scripts/e2e/viewports.ts
source_sha256: 782bb5ba6cfef8ad14372bdb8683fc2e8704dc714f4c2824cc9bde071a23a3e1
context_sha256: 7d14456e5e897e2c13196aaba6fe0023c69aecfeda3ab2ca766f36ba9b4cce18
generated_at: 2026-12-14T09:39:17.206538+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/e2e/viewports.ts

## Purpose
Single source of truth for the "layout matrix": the device sizes every browser suite lays the app out at. It is pure data (no `cy`, no DOM), so the Cypress support code, `cypress.config.ts`, Vitest and Node report tools can all import it. Sizes are defined here and nowhere else. The file's header points to a design doc for the rationale behind each band, but that doc is not part of this page.

## Key elements
- `Viewport` (interface): `width` and `height` in CSS pixels, `touch` (a device class with a coarse pointer, for which `applyViewport` switches touch emulation), and `why` (a one-line reason the size exists).
- `VIEWPORTS` (const): the layout matrix, one entry per breakpoint band plus two stress sizes. Declared `as const satisfies Record<string, Viewport>`.
  - `phone-small` 320×568, touch (WCAG 1.4.10 reflow width)
  - `phone` 390×844, touch (the width below which the data table stacks rows)
  - `phone-landscape` 844×390, touch (short height; also stands in for 200% zoom on a desktop)
  - `tablet` 1024×768, touch (nav collapsed, grid wide)
  - `desktop` 1280×800, non-touch (the configured default; all desktop visual baselines use this size)
- `ViewportName` (type): `keyof typeof VIEWPORTS`.
- `REPORT_VIEWPORTS` (const): sizes a report tool needs that the matrix does not sweep. It currently has only `lighthouse-mobile` 412×823, touch, which is Lighthouse's mobile preset.

## Relationships
The file only exports data and types. Its neighbors are its consumers or related code. Only the following is stated in the file itself:
- `tests/support/e2e/apply-viewport.ts` applies a viewport and switches touch emulation based on the `touch` flag.
- `cypress.config.ts`, Vitest tests and Node report tools are named as importers. The other neighbors (the sweep, capture and layout-check helpers, `viewport-matrix.spec.ts`, the design-manual capture scripts and `scripts/lighthouse/settings.ts`) sit in the dependency graph. I can't confirm from this file what each one does with it.

## Notes
- Keep this module free of `cy`, DOM and other runtime-specific imports, since several runtimes load it.
- Add or change sizes here only. Do not hard-code sizes elsewhere.
- `REPORT_VIEWPORTS` is deliberately separate from `VIEWPORTS`, so report-only sizes are not swept by the layout suites.
