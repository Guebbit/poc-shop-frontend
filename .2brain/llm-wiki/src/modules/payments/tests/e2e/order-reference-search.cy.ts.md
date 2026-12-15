---
source: src/modules/payments/tests/e2e/order-reference-search.cy.ts
source_sha256: 7517fe215c7a9212811d0a88218406f729a54b08f2f8d96927acb0a3e7652db9
context_sha256: 4d12ccdc707161f014ff4cdb5f91eada693a7569d14671d98ba1b0937a34a338
generated_at: 2026-12-14T12:13:51.639758+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/payments/tests/e2e/order-reference-search.cy.ts

## Purpose
A Cypress end-to-end spec for the admin's RF-reference lookup on the orders list. A customer checks out by bank transfer, which is the one path that freezes an RF reference onto the order. The admin then pastes that reference into the orders search and lands on the order's edit page, where `RecordOfflinePaymentForm` lives.

## Key elements
- **`describe('Order reference search')`**: the suite. Its `beforeEach` visits `/en` and calls `cy.restore()` to reset state.
- **Test 1, "finds the order a pasted RF reference pays"**:
  - Logs in as `user`, then filters the product list with `cy.filterByNarrowestCategoryOf('product.rich')` and opens the first product card. It adds the product to the cart.
  - In the cart it selects the `pickup` shipping method and the `bank_transfer` payment method, then checks out.
  - Checkout lands on the order page (`#order-target`). The test reads the reference from `[data-test=transfer-reference]` and trims it. The reference is displayed grouped in 4s, and the test pastes it that way.
  - It logs out, logs in as `admin`, and visits `/en/sales/orders`. It types the reference into `order-reference-search-input` and submits.
  - It asserts the URL matches `/orders/<24-hex id>/edit`. It also asserts that `#order-edit-page` and `[data-test=record-offline-payment-form]` exist.
- **Test 2, "blocks the search in place, not with a toast, for a reference nothing matches"**:
  - Logs in as `admin` and searches for `RF00 0000 0000 0000 0000 0000 0`.
  - It asserts the URL still contains `/orders` and does not end in `/edit`.
  - It asserts that `[data-test=order-reference-search-error]` contains "No order matches this reference."

## Relationships
- Imports `seedAccount` from `tests/support/e2e/scenario.ts`. The first test uses `seedAccount('user').email` to check that the customer's email no longer appears after logging out.

## Notes
- The test uses a physical, shippable product (`product.rich`) on purpose. A digital-only product needs no shipping method and refuses one, so `.first()` alone isn't guaranteed to land on a product this flow can ship.
- `pickup` is chosen because it needs no address, so the checkout button enables on the method alone.
- The reference is searched in its displayed, space-grouped form. The test relies on the API tolerating those spaces and does not do an exact-value round-trip.
- The no-match case expects an inline error on the search control, not a toast.
- The spec calls custom Cypress commands (`cy.restore`, `cy.loginAs`, `cy.logout`, `cy.navigateTo`, `cy.filterByNarrowestCategoryOf`, `cy.goToCart`) that are not defined in this file.
