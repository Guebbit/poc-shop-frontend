---
source: tests/support/e2e/a11y-sweep.ts
<<<<<<< HEAD
generated_at: 2026-12-14T14:24:28.205684+00:00
=======
generated_at: 2026-12-19T06:29:52.811633+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# tests/support/e2e/a11y-sweep.ts

## Purpose
<<<<<<< HEAD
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
=======
Provides the shared Cypress sweep that runs axe accessibility audits (plus layout, touch and focus checks) over a set of routes at one authentication level. Each module's own `a11y.cy.ts` supplies its routes, so the accessibility coverage is deleted together with the module and no central route list can go stale. The file deliberately knows no domain routes. It also has a "design capture" mode that photographs the same cases instead of auditing them.

## Key elements
- `A11ySweepCase`: one audited state of one route. Its fields are:
  - `name`
  - `route`: a path with the locale prefix, or a function that resolves one at test time.
  - `prepare`: an optional step such as opening a drawer or submitting an empty form.
  - `theme`: `'dark'`, switched through the toggle.
  - `viewport`: a `ViewportName`.
  - `layout`: `LayoutCaseOptions` that narrow the layout matrix.
- `A11ySweepRoute`: an alias of `SweepRoute`, which is a path or a way to find one.
- `A11ySweepEntry` (internal): the terse `[name, route]` tuple or a full case. `toCase` expands it into a full case.
- `MATRIX_ORDER`: the sizes walked after the first: desktop, tablet, phone-landscape, phone, phone-small.
- `isNarrow`: true when the viewport width is below `BREAKPOINTS.sm`.
- `TOUCH_SCAN_SIZE`, `isTouchScanned`: the touch scan runs once, at `phone-small`. A case pinned to a touch viewport is scanned at that viewport instead.
- `auditAt(case, size)`: runs the checks for one size:
  - `cy.checkLayout` at every size.
  - `cy.checkTargetComfort` at phone sizes.
  - `cy.checkFocusWalk` at `phone-small`.
  - `cy.checkPageA11y` at `phone`.
  - `cy.checkTouchReachable` where `isTouchScanned` allows.
  - A text-mode layout re-check (overflow and clipped only) where `TEXT_MODE_AT` defines a mode for the size.
- `sweepLayout(case, first)`: resizes in place across `sizesFor(MATRIX_ORDER, case.layout)`. It uses `applyViewport`, `settleLayout` and `waitForTransitions`. A case with its own `viewport` is audited only at that size.
- `captureShot` and `captureA11y`: capture mode. `captureA11y` expands the cases with `expandCaptureCases` into one `it()` per planned shot. Locales come from `Cypress.expose('designCaptureLocales')` and default to `DEFAULT_LOCALE`. Each shot calls `reachState`, asserts the `.v-theme--<theme>` class, then calls `cy.captureDesign`.
- The exported sweep functions that wrap these helpers lie beyond the visible part of the file.

## Relationships
- `scripts/e2e/layout-findings.ts`: supplies `assertCaseOptions`, `sizesFor`, `TEXT_MODE_AT` and `LayoutCaseOptions`.
- `scripts/e2e/viewports.ts`: supplies `VIEWPORTS` and `ViewportName`.
- `src/ui/vuetify/breakpoints.ts`: supplies `BREAKPOINTS`, used for the narrow-size test.
- `scripts/audit/design-manual/scripts/capture-matrix.ts`: supplies `expandCaptureCases`, `moduleOfSpec`, `withLocale`, `PlannedShot` and `DEFAULT_LOCALE`, which decide which sizes, themes and locales a case becomes in capture mode.
- `tests/support/e2e/apply-viewport.ts`: supplies `applyViewport`, which resizes the page.
- `./sweep-state`, `./layout-checks`, `./commands` and `../scenario-description` supply the route and state helpers, the layout and text-mode helpers, `waitForTransitions`, and the `E2ERole` type.
- Per-module `src/modules/*/tests/e2e/a11y.cy.ts` specs (account, api-keys, locales, notes, observability, site, users, webhooks) and `tests/e2e/specs/a11y.cy.ts` import this file. Each passes its own routes.
- `src/modules/locales/tests/use-dictionary-aggregation.spec.ts` is also linked to this file in the dependency graph. The visible content does not show how.

## Notes
- Only `serious` and `critical` axe impacts fail a run. All findings are written to `reports/a11y/`.
- `viewport`, `theme` and `prepare` are applied after the content wait and before axe, so the audit sees the state a visitor actually reaches.
- Layout resizes happen in place, not by reloading. This keeps the state `prepare` built, and nothing in `src/` reads the width at mount.
- Capture mode is enabled by `E2E_DESIGN_CAPTURE=true` (`expose.designCapture`). The flag is read at spec collection time, because the matrix decides how many `it()`s exist. With the flag unset, behavior does not change.
- In capture mode, each shot asserts its theme so a shot never records the host's preferred theme.
- A separate a11y-coverage cross-cutting spec checks each module's route list against its sweep and fails on any route path no sweep visits.
>>>>>>> core
