---
source: tests/support/e2e/sweep-state.ts
source_sha256: 2889fe2cfd8a164c8cf7075d8281068fe3666c7c1f6bfe4dcf14fb2df45eef28
context_sha256: af49d60422462d785a04493a1c88ff4bc9787093c3c463df367aeb0f6532177b
generated_at: 2026-12-14T14:29:37.909162+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/support/e2e/sweep-state.ts

## Purpose
Puts a page into the state a sweep case audits: the route, the viewport size, the theme, and an optional `prepare` step. The a11y sweep, layout checks, visual cases and design capture all start from the same place, so these steps live here once.

## Key elements
- `SweepRoute`: a path string, or a function returning a `Cypress.Chainable<string>` for paths that need the backend to look up.
- `SweepState`: the state one case reaches. It has `route`, plus optional `prepare` (plain Cypress commands), `theme` (`'dark'` only) and `viewport` (a `ViewportName` from the layout matrix).
- `resolveRoute(route)`: wraps a literal string with `cy.wrap`. A function is called at that moment, inside the test.
- `switchToDarkTheme()`: switches to dark the way a visitor does, then asserts `.v-application.v-theme--dark` exists.
  - If `win.innerWidth < BREAKPOINTS.sm`, it opens the hamburger (`[aria-controls=app-drawer]`), clicks the drawer's theme entry, presses Escape, and asserts the drawer is no longer visible.
  - Otherwise it clicks `[data-test=theme-toggle]`.
- `reachState(state)`: the main entry point.
  1. Applies the viewport, if given.
  2. Calls `cy.trackNetwork()`.
  3. Resolves the route and visits it.
  4. Waits for `h1`.
  5. Calls `cy.settleNetwork()`, then asserts no `.v-btn--loading` and no `.v-data-table--loading`.
  6. Switches to dark theme if requested.
  7. Runs `prepare`.

## Relationships
- `tests/support/e2e/apply-viewport.ts`: `reachState` calls `applyViewport` before the visit.
- `scripts/e2e/viewports.ts`: supplies the `ViewportName` type used for the `viewport` field.
- `src/ui/vuetify/breakpoints.ts`: supplies `BREAKPOINTS`, whose `sm` value is the threshold `switchToDarkTheme` uses to choose between the app-bar toggle and the drawer.
- `a11y-sweep.ts`, `visual-sweep.ts` and `tests/e2e/specs/layout-checks.cy.ts`: the sweep consumers the module header names as sharing these steps. The file content doesn't show how each one imports it.

## Notes
- `cy.trackNetwork()` and `cy.settleNetwork()` are custom Cypress commands defined elsewhere. `trackNetwork` is called before the visit so the page's first fetch is counted.
- The viewport is applied before the visit so the page lays out for that size from the start, with no reflow during the audit.
- The loading checks (`.v-btn--loading`, `.v-data-table--loading`) pass trivially before the first fetch fires. That is why the network settle comes first.
- The loading selectors are deliberately narrow. A bare `.v-progress-circular` would match the app shell's permanently mounted, CSS-hidden indicator and never clear.
- The theme toggles use `data-test` selectors so the Italian sweep also finds them.
