---
source: tests/e2e/specs/journeys/op15-order-housekeeping.cy.ts
source_sha256: 8c720ada116301f616ea3cb39b7d9d590929c0fd24514f3558d70b3bba44eb7d
context_sha256: fa94525369c4369e29e33a068cea6a8ca56221a1a6f59f3ffeca31726dc84bed
generated_at: 2026-12-14T14:11:38.368447+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/op15-order-housekeeping.cy.ts

## Purpose
Cypress end-to-end journey "OP15 · Order housekeeping". It checks that a shop manager can soft-delete a canceled order (hidden from the customer, still visible to staff when deleted orders are included, marked deleted), restore it, and hard-delete only a canceled, never-paid order. It also checks that the manager can't delete open or paid orders directly. The file declares `requires-module: account, inventory, orders, products`.

## Key elements
- `OrderSearchLike` / `ProductLike`: minimal response shapes for the order search (`items[].id`) and inventory level (`available`).
- `customerListing(orderId)`: calls `POST /orders/search` as the `user` role and returns the matching order ids. An empty array means the order is hidden from the customer.
- `rowOf(orderId)`: visits `/en/sales/orders?id=<id>&deleted=include` and yields that order's list row, found via its `row-view` link. No id is typed into a search box.
- The single `it` test, which uses the seeded subjects `order.paid`, `order.awaitingTransfer`, `order.canceled` and `product.rich`. It runs as `manager` and goes through these steps:
  1. Record the product's `available` units from `/inventory/levels/<id>`.
  2. Check that the paid order's row has no `row-delete`.
  3. Check that the customer sees the canceled order.
  4. Soft delete the canceled order and confirm in the dialog. Its row shows `row-deleted` and `row-restore`, and the customer's listing is empty.
  5. Restore it, with no confirmation needed. The row and the customer listing both return.
  6. Check that neither the paid order nor the open (awaiting-transfer) order offers `row-hard-delete`.
  7. Cancel the open order through the admin API.
  8. Hard delete it and confirm. The row is gone from the staff list and the customer listing is empty.
  9. Poll until the product's `available` count rises by exactly 1.

## Relationships
- Imports `eventually` from `tests/support/e2e/steps.ts` to poll the inventory level until the released unit shows up.

## Notes
- `beforeEach` visits `/en`, calls `cy.restore()`, then visits `/en` again to reset the seeded state.
- The header comment says a hard delete is refused on a paid order because an invoice was frozen from its payment. It points to a backend order-removal service as the source of that rule.
- The header comment says the manager holds `delete:Order` and the moderator does not. This spec only exercises the manager.
- The open order is canceled through the admin API rather than the UI. Canceling returns its held units to the shelf, and the stock check at the end verifies this.
