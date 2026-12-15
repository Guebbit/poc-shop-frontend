---
source: tests/e2e/specs/journeys/op5-cancel-only-or-refund.cy.ts
source_sha256: 75ecc28fac695ed3ead9fa30f124352e183e536798c201a052784a9e9d3b5b9e
context_sha256: fa94525369c4369e29e33a068cea6a8ca56221a1a6f59f3ffeca31726dc84bed
generated_at: 2026-12-14T14:18:54.180976+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/op5-cancel-only-or-refund.cy.ts

## Purpose
Cypress end-to-end journey "OP5" showing that an operator's "cancel only" and "cancel and refund" actions on a paid order are different. Cancel only cancels the order and returns stock but leaves the payment captured, so "refund only" can still settle it later. Cancel and refund does both in one press and issues a credit note. The spec declares `requires-module: account, inventory, orders, payments, products`.

## Key elements
- `describe('OP5 · Cancel only versus cancel and refund')`: one `it` that walks the whole story. `beforeEach` visits `/en`, calls `cy.restore()`, then visits `/en` again.
- `PaymentLike`, `OrderLike`, `ProductLike`: local interfaces typing only the API fields the test reads (`status`, `displayStatus`, `amount`, `amountRefunded`, `items[].quantity`, `available`).
- `unitsIn(order)`: sums item quantities across an order's lines, treating a null order as zero.
- Flow, split into `cy.step` blocks:
  - Seeds come from `cy.subjectId('order.paid')` (kept order), `cy.subjectId('order.paidExpress')` (refunded order) and `cy.subjectId('product.rich')`.
  - Before acting, the test records the product's `available` stock and the total units held by both orders.
  - Cancel only on the kept order (`button-cancel-only`): the order is `canceled`, the payment stays `succeeded` with `amountRefunded` 0, and `button-cancel-and-refund` becomes disabled.
  - Refund only on the same order (`button-refund-only`): the payment's `displayStatus` becomes `refunded` and `amountRefunded` equals `amount`.
  - Cancel and refund on the second order: the order is `canceled` and the payment ends up `refunded`.
  - Each order has exactly one credit note.
  - The customer is mailed "Your order was cancelled" and "Your refund has been issued" for each order.
  - Final stock equals the earlier level plus both orders' units.

## Relationships
Imports four helpers from `tests/support/e2e/steps.ts`:
- `paymentOfOrder`: fetches an order's payment as admin.
- `eventually`: retries a query until a predicate holds. It is used for the asynchronous refund after cancel and refund.
- `creditNotesOf`: fetches an order's credit notes.
- `orderMailTo`: checks that the `user` account received a mail with the given subject for an order.

## Notes
- Admin API reads (`cy.apiAs('admin', 'GET', ...)`) are used for assertions. The UI is only used to click the action buttons on `/en/orders/<id>/edit`.
- Only the cancel-and-refund payment check is wrapped in `eventually`. The other payment checks use plain `.should`, including the one after refund only.
- `[data-test=order-edit-actions-error]` must not exist after the cancel actions.
- The test is one long `it` with deeply nested `cy.subjectId` callbacks, so a failure anywhere stops the rest of the story.
