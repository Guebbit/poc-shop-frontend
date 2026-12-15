---
source: tests/e2e/specs/journeys/fr18-keyboard-only-warehouse-shift.cy.ts
source_sha256: ecf8e51c0544cc7bd30b4f00592cc93461c0eb98406afe6851d87674a0bda0de
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T14:04:24.349352+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/fr18-keyboard-only-warehouse-shift.cy.ts

## Purpose
A Cypress end-to-end journey (FR18) that proves a warehouse worker can complete a whole shift using only the keyboard. The warehouse user signs in (including the two-factor step), starts a paid express order, opens the ship dialog, backs out with Escape, reopens it, ships with a tracking code, and marks the order delivered. No step uses a pointer click. The file header declares `requires-module: account, delivery, orders`.

## Key elements
- `TRACKING_CODE` — constant `'FR18-TRACK-001'`, the tracking code typed into the ship dialog.
- `OrderStatus` — interface (`status`, optional `fulfillmentStatus`) typing the API response read back for the order.
- `activate(selector)` — helper that waits for the control to be enabled, focuses it, asserts it holds focus (`cy.focused().should('match', selector)`), then sends Enter via `cy.realPress`. This stands in for a click.
- `describe` / single `it` — `beforeEach` visits `/en`, calls `cy.restore()`, and visits `/en` again. The test runs these steps:
  1. **Sign in**: on `/en/login`, `cy.accountOf('warehouse')` supplies email, password and TOTP secret. Typing and Tab/Enter fill the form. On `#two-factor-challenge-page`, the `loginTotpCode` task (given the secret and `apiUrl`) produces the code, which is typed and submitted with Enter. It then waits for `[data-test=admin-menu]`.
  2. **Start**: opens `/en/orders/<id>` for `cy.subjectId('order.paidExpress')` and activates `mark-started`.
  3. **Escape backout**: activates `open-ship`, checks the dialog is an active `.v-overlay--active` holding focus, types the code, presses Escape, then checks the dialog is gone, focus is back on `open-ship`, and the order's API status (read as `admin`) is not `shipped`.
  4. **Ship**: reopens the dialog, focuses the tracking-code input, types the code and presses Enter. `shipment-tracking` must contain the code.
  5. **Deliver**: activates `mark-delivered`, then asserts via the API that the status is `delivered`.

## Relationships
No graph neighbors; this file is a standalone spec and neither imports nor is imported by other files in the dependency graph. At runtime it calls Cypress commands and tasks that are registered elsewhere and not defined here, but they are not graph neighbors.

## Notes
- Interaction uses real key events (`realType`, `realPress`) rather than synthetic Cypress `type`/`click`, so focus and the Escape behaviour are exercised as a browser would handle them.
- The `data-test` selectors are the contract with the UI: `mark-started`, `open-ship`, `ship-submit`, `ship-tracking-code`, `shipment-tracking`, `mark-delivered`, `admin-menu`, `two-factor-challenge-code`.
- The `.v-overlay--active` check suggests a Vuetify dialog.
- Final order state is verified through the API, not only the UI, both after the Escape and at the end.
