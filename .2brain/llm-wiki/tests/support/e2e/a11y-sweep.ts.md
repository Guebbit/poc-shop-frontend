---
source: tests/support/e2e/a11y-sweep.ts
generated_at: 2026-12-14T14:24:28.205684+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/support/e2e/a11y-sweep.ts

## Purpose
Shared Cypress helper that runs one axe accessibility sweep over a set of routes at a single authentication level. Each module's e2e spec supplies its own routes, so a deleted module takes its a11y coverage with it instead of leaving orphaned routes in a central list. The file deliberately names no domain; it owns only the sweep mechanics. A cross-cutting a11y-coverage spec checks that every route in each module's `routes.ts` is visited by some sweep.

## Key elements
- `A11ySweepCase`: one audited state of one route. Fields:
  - `name`: what a failure reports.
  - `route`: a path with the locale prefix, or a function resolved inside the test (for example to carry a record id).
  - `prepare`: puts the page in a state before axe runs.
  - `theme`: `'dark'`, switched through the toggle.
  - `viewport`: a named size from the layout matrix.
  - `layout`: `LayoutCaseOptions` that narrow the matrix or allow single elements.
- `A11ySweepRoute`: alias of `SweepRoute` (a path, or a way to find one once the backend can be asked).
- `A11ySweepEntry` and `toCase`: allow the terse `[name, route]` tuple as well as a full case, and expand the tuple into a case.
- `MATRIX_ORDER`: the sizes walked after the first: desktop, tablet, phone-landscape, phone, phone-small.
- `auditAt(case, size)`: runs `cy.checkLayout` at a size, plus:
  - `checkTargetComfort` at phone and phone-small.
  - `checkFocusWalk` at phone-small only.
  - `checkPageA11y` at phone.
  - `checkTouchReachable` where `isTouchScanned` allows it.
  - A text-mode layout re-check (`overflow` and `clipped` only) when `TEXT_MODE_AT[size]` is set.
- `sweepLayout(case, first)`: resizes in place across the sizes the case covers, or only the loaded size when the case pins a `viewport`. It reuses the page state `prepare` built.
- `captureShot` / `captureA11y`: capture mode. It emits one `it()` per planned shot, expanded from `capture-matrix`, and calls `cy.captureDesign()` instead of auditing.
- The exported sweep function (its signature is cut off in the visible source) takes a label and routes, `[human name, path]` pairs or cases.

## Relationships
- `scripts/e2e/layout-findings.ts`: supplies `assertCaseOptions`, `sizesFor`, `TEXT_MODE_AT` and `LayoutCaseOptions`.
- `scripts/e2e/viewports.ts`: supplies `VIEWPORTS` and `ViewportName`. Widths and touch flags decide which checks run.
- `scripts/audit/design-manual/scripts/capture-matrix.ts`: supplies `expandCaptureCases`, `moduleOfSpec`, `withLocale`, `PlannedShot` and `DEFAULT_LOCALE`. It decides which sizes, themes and locales a case becomes in capture mode.
- The module a11y specs (`src/modules/*/tests/e2e/a11y.cy.ts`, `src/modules/addresses/tests/e2e/address-dialog-a11y.cy.ts`) are the callers. Each passes its own routes to this sweep.
- `src/modules/locales/tests/use-dictionary-aggregation.spec.ts` is also a graph neighbor. The visible source does not show how it interacts with this file.
- Sibling support files imported here: `apply-viewport`, `commands`, `layout-checks`, `sweep-state` and `../scenario-description` (for `E2ERole`). Also `src/ui/vuetify/breakpoints` (for `BREAKPOINTS`).

## Notes
- Only `serious` and `critical` axe findings fail a run (see `cy.checkPageA11y()`). All findings are written to `reports/a11y/`.
- `viewport`, `theme` and `prepare` are applied after the content wait and before axe.
- Capture mode is enabled with `E2E_DESIGN_CAPTURE=true` (`expose.designCapture`). It is read when the spec is collected, because the matrix decides how many `it()`s exist. It skips axe, the layout matrix and the touch scan.
- Capture locales come from `Cypress.expose('designCaptureLocales')` as a comma-separated string, falling back to `DEFAULT_LOCALE`.
- Each capture shot asserts the `.v-theme--<theme>` class, so it never records the host's preferred theme.
- The touch scan runs once, at `phone-small`, for matrix cases. Cases pinned to a touch viewport are scanned at that viewport.
- Resizing in place is used instead of reloading because it keeps the state `prepare` built. The file's comment says nothing in `src/` reads the width at mount.
- Dark theme is switched through the UI toggle, not by setting Vuetify's theme directly, so the sweep only audits states a visitor can reach.
