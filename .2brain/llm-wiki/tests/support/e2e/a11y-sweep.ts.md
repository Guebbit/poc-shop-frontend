---
source: tests/support/e2e/a11y-sweep.ts
source_sha256: 28bf98d98bafbbf7d08689c619816e350f2be276379c724d24fc4b14c32f9d6f
context_sha256: c9ad03032f294f06375421596f42d3169771b1e1d6402308f5055c47aed63509
generated_at: 2026-12-19T12:08:43.870890+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/support/e2e/a11y-sweep.ts

## Purpose
Provides the shared accessibility (axe) sweep that each module's Cypress a11y spec calls with its own routes. It also does layout, touch and focus checks across a viewport matrix. In capture mode, it photographs the same cases for design review instead of auditing them. It knows no domain routes. Each module owns its routes, so deleting a module removes its coverage without leaving orphaned entries in a central list.

## Key elements
- **`A11ySweepCase`**: one audited state of a route. Fields:
  - `name`: what a failure reports.
  - `route`: a path with locale prefix, or a function that resolves one inside the test.
  - `prepare`: a step that runs after the content wait and before axe.
  - `theme`: `'dark'`, switched through the toggle.
  - `viewport`: pins the case to one size.
  - `layout`: `LayoutCaseOptions` that narrow the matrix or allow specific elements.
- **`A11ySweepRoute`**: alias of `SweepRoute` from `sweep-state`.
- **`A11ySweepEntry`**: either a terse `[name, route]` tuple or a full case. `toCase` expands tuples.
- **`MATRIX_ORDER`**: the sizes walked after the first: desktop, tablet, phone-landscape, phone, phone-small.
- **`isNarrow` / `isTouchScanned` / `TOUCH_SCAN_SIZE`**: decide which checks apply at a size. The touch scan runs once, at `phone-small`. A case pinned to a viewport is scanned at that size instead.
- **`auditAt`**: runs the checks for one size:
  - `cy.checkLayout`, always.
  - `cy.checkTargetComfort` at `phone` and `phone-small`.
  - `cy.checkFocusWalk` at `phone-small` only.
  - `cy.checkPageA11y` at `phone`.
  - `cy.checkTouchReachable` where the touch scan applies.
  - An extra `checkLayout` under `TEXT_MODE_AT[size]` via `withTextMode`, limited to the `overflow` and `clipped` checks.
- **`sweepLayout`**: loads the case once, then resizes in place with `applyViewport`, `settleLayout` and `waitForTransitions`. This keeps the state `prepare` built. Pinned cases audit only their own size.
- **`captureShot` / `captureA11y`**: capture mode. `captureA11y` expands cases through `expandCaptureCases` into one `it()` per planned shot. Locales come from `Cypress.expose('designCaptureLocales')`, falling back to `DEFAULT_LOCALE`. `captureShot` reaches the state, asserts the `.v-theme--<theme>` class, then calls `cy.captureDesign`.

## Relationships
- **`scripts/e2e/layout-findings.ts`**: supplies `assertCaseOptions`, `sizesFor`, `TEXT_MODE_AT` and `LayoutCaseOptions`.
- **`scripts/e2e/viewports.ts`**: supplies `VIEWPORTS` and `ViewportName`. Width and touch flags drive the size checks.
- **`scripts/audit/design-manual/scripts/capture-matrix.ts`**: decides which sizes, themes and locales a case becomes in capture mode. It supplies `expandCaptureCases`, `moduleOfSpec`, `withLocale`, `PlannedShot` and `DEFAULT_LOCALE`.
- **Sibling support files** (`apply-viewport`, `commands`, `layout-checks`, `sweep-state`): provide viewport application, transition waits, layout and text-mode helpers, and `reachState` and `resolveRoute`.
- **Module a11y specs** (`account`, `addresses` address dialog, `api-keys`, `cart`, `inventory`, `locales`, `notes`, `observability`, `orders`, `payments`, `products`): each imports this sweep and passes its own routes.
- **`src/modules/locales/tests/use-dictionary-aggregation.spec.ts`**: listed as a graph neighbor. The visible content shows no interaction with it.

## Notes
- A run fails only on `serious` and `critical` axe impacts, via `cy.checkPageA11y()`. All findings are written to `reports/a11y/`.
- A cross-cutting a11y-coverage spec parses each module's `routes.ts` and fails on any route path that no sweep visits.
- The `E2E_DESIGN_CAPTURE` flag (`expose.designCapture`) is read at spec collection time, because the matrix decides how many `it()`s exist. With it unset, behavior is unchanged.
- In capture mode there is no axe, no layout matrix and no touch scan.
- Capture shots assert the theme class so a shot never records the host's preferred theme.
- The dark theme is applied through the toggle, not by setting Vuetify's theme directly.
- Resizing in place relies on nothing in `src/` reading the width at mount.
