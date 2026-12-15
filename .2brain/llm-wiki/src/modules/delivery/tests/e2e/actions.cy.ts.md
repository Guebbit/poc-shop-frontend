---
source: src/modules/delivery/tests/e2e/actions.cy.ts
source_sha256: 3321883faf51de60d5cb481a048695d7f6f86347ff73a76e721b78d22ad0e40b
context_sha256: 9e6cbfaae948277c920706cdffc6af58642077b053a7f25b755f85b0d8cbd1d2
generated_at: 2026-12-14T11:11:27.524465+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/delivery/tests/e2e/actions.cy.ts

## Purpose
Cypress e2e spec for the delivery module's fulfillment screen failure paths. It declares two table rows for the shared `actionTable` runner. Each row checks that a server fault on shipping or holding a group keeps the dialog open with the typed input, shows the error alert, and lets a retry succeed.

## Key elements
- `paidOrderPage`: helper that resolves the seeded subject `order.paidExpress` via `cy.subjectId` and returns the `/en/orders/<id>` path. Both rows use it as `route`.
- `actionTable('delivery', [...])`: registers the two cases under the `'delivery'` group. Both use the `warehouse` persona and `kind: 'dialog'`.
- **Failed shipment case**
  - `prepare`: clicks `mark-started`, opens the first `open-ship`, and types tracking code `1Z-ACTIONS-0001`.
  - `trigger`: clicks `ship-submit` once it is enabled.
  - `intercept`: `POST **/delivery/fulfillment-orders/*/shipments`, operation `/delivery/fulfillment-orders/{id}/shipments`.
  - `alert`: `ship-items-error`. `dialog` and `control` are both `[data-test=ship-submit]`.
- **Failed hold case**
  - `prepare`: opens `open-hold`, then picks "High risk" from the `hold-reason` listbox.
  - `trigger`: clicks `hold-submit` once it is enabled.
  - `intercept`: `POST **/delivery/fulfillment-orders/*/hold`, operation `/delivery/fulfillment-orders/{id}/hold`.
  - `alert`: `hold-error`. `dialog` is `[data-test=hold-dialog]` and `control` is `[data-test=hold-submit]`.

## Relationships
- Imports `actionTable` from `tests/support/e2e/action-table.ts`. That runner consumes the row fields (`name`, `persona`, `route`, `prepare`, `trigger`, `intercept`, `kind`, `alert`, `dialog`, `control`). This file contains no test logic of its own beyond those definitions.

## Notes
- Selectors use `data-test` attributes.
- The two rows differ in how `dialog` is specified: the ship row points at the submit button and the hold row at the dialog element.
- The file does not show how the runner injects the fault or performs the retry. That behavior lives in `action-table.ts`.
