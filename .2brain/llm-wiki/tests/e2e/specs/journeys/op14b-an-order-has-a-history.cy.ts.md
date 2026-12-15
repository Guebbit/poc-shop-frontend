---
source: tests/e2e/specs/journeys/op14b-an-order-has-a-history.cy.ts
source_sha256: c2a5c88a418fc23ccee7b748a1a9cacc821ea209625db09348a35039b1da8e76
context_sha256: fa94525369c4369e29e33a068cea6a8ca56221a1a6f59f3ffeca31726dc84bed
generated_at: 2026-12-14T14:11:25.283970+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/op14b-an-order-has-a-history.cy.ts

## Purpose
Cypress end-to-end journey "OP14b · An order has a history". An admin edits and cancels an order, ships and delivers another, and status-overrides a third. The test then checks that the order's "history" button opens the audit page filtered to that order. It also checks that the audit trail records the right action, actor role, outcome and (for overrides) reason. The history button on user and note pages is covered by `op14`.

## Key elements
- `REASONS`: constant holding the reason text typed into the override form (`status`), so the audit row's `metadata.reason` can be matched.
- Single `it` test, run after `beforeEach` (visit `/en`, `cy.restore()`, visit `/en` again), using three seeded subjects:
  - `order.awaitingTransfer`: change email via `order-edit-email`, then cancel. It asserts `order.updated` and `order.canceled` audit rows. It then clicks `order-history`, expects `/en/audit` with `target=<id>`, and expects one `list-row` per API audit row. The updated and canceled rows must have `actorRole` `admin` and outcome `success`.
  - `order.paidExpress`: mark started, ship with tracking code `TRK-E2E-OP14` (no force toggle shown), then mark delivered. It waits for `admin.order.shipped` and `admin.order.delivered` rows and checks the delivered row's actor role is `admin`.
  - `order.paid`: the status-only override. The submit button starts disabled, and the dropdown offers exactly 3 options, excluding "Paid" and "Pending". After choosing "Processing" and typing a reason, the test submits and checks that the `order.status_overridden` row's `metadata` includes `mode: 'status'`, `from: 'paid'`, `to: 'processing'` and the reason.

## Relationships
Imports `auditHas`, `auditRowsFor` and `eventually` from `tests/support/e2e/steps.ts`. These assert on and fetch the audit rows for a target, and poll until a condition holds.

## Notes
- The audit page shows only action, actor role and outcome. Reasons are not a column, so the test reads them from the audit row `metadata` via the API (`GET /audit?target=`).
- Delivery takes no reason; it writes `admin.order.delivered` with the shipment it closed.
- An override can't move an order out of `pending`, so the delivery subject is the already-paid `order.paidExpress`.
- The override has `stepUp: critical`. The admin has just signed in, so no re-auth dialog is expected.
- The file declares `// requires-module: account, delivery, observability, orders`.
- Besides the imported helpers, the test relies on custom Cypress commands (`cy.restore`, `cy.subjectId`, `cy.loginAs`, `cy.step`) that are not defined in this file.
