---
source: tests/e2e/specs/journeys/op34-staff-buy-like-anyone.cy.ts
source_sha256: 8b535b7fb4e5df3098629695ebd3dc63e59aa76f1ff832e7255ef9b511bf52e5
context_sha256: fa94525369c4369e29e33a068cea6a8ca56221a1a6f59f3ffeca31726dc84bed
generated_at: 2026-12-14T14:16:02.392081+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/op34-staff-buy-like-anyone.cy.ts

## Purpose
Cypress end-to-end journey "OP34" showing that staff accounts are ordinary customers of the shop. A warehouse worker and a moderator each shop from the storefront, check out, and pay by card. The warehouse worker then reads their own order. The moderator refunds their own order, and the audit log marks that refund as an own-order action. The file declares `requires-module: account, cart, orders, payments`.

## Key elements
- `AuditRowLike`: minimal interface for an audit row, reading only `metadata.ownOrder`.
- `buyByCard()`: shared helper that runs the whole purchase and returns a chain yielding the new order id.
  - Adds `product.rich` to the cart from the storefront and opens the cart (expecting one item).
  - Picks standard shipping and adds a new "Work" address through the address dialog (Modena, Italy).
  - Clicks checkout, pays by card, and asserts the payment status contains "Succeeded".
  - Takes the order id from the last segment of the current URL pathname.
- `describe('OP34 · Staff buy like anyone')`: the test suite. `beforeEach` visits `/en`, restores state, then visits `/en` again.
  - Test 1: logs in as `warehouse`, buys, checks the order's row link appears in `/en/orders`, opens `/en/orders/:id`, and checks that the order number contains a digit.
  - Test 2: logs in as `moderator`, buys, opens `/en/orders/:id/edit`, and presses `button-refund-only`. It asserts the button is enabled and that no reauth dialog appears, because the session is fresh. It then polls the audit API as `admin` until some row has `metadata.ownOrder === true`.

## Relationships
Imports `addToCartFromStorefront`, `eventually`, and `fillAddressDialog` from `tests/support/e2e/steps.ts`:
- `addToCartFromStorefront` and `fillAddressDialog` drive the purchase flow in `buyByCard`.
- `eventually` retries the audit query in the moderator test until its predicate holds.

## Notes
- The refund is allowed because the refund rule checks the permission, not who owns the order.
- The audit lookup is `GET /audit?target=<orderId>&pageSize=100`, made as `admin`. It tolerates a missing `items` array by falling back to `[]`.
- Beyond the imported helpers, the spec calls custom Cypress commands (`cy.goToCart`, `cy.payWith`, `cy.loginAs`, `cy.restore`, `cy.step`, `cy.apiAs`) that are not defined or imported in this file.
