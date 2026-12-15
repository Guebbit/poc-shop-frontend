---
source: tests/e2e/specs/journeys/cu26-a-pulled-product-leaves-a-message.cy.ts
source_sha256: fb69d43cce460811580f4e828bba19b6536611a0d19862476c554c34323b230c
context_sha256: fa94525369c4369e29e33a068cea6a8ca56221a1a6f59f3ffeca31726dc84bed
generated_at: 2026-12-14T13:57:40.894323+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/cu26-a-pulled-product-leaves-a-message.cy.ts

## Purpose
A Cypress end-to-end journey (CU26) that checks what a customer sees when an editor takes a product off sale while it sits in their cart and wishlist. The customer should be notified live, without reloading, by a toast and a badge. The bell should keep one message per list until the customer deletes it. The file declares `requires-module: account, cart, notifications, products, wishlist`.

## Key elements
- `BELL`, `BADGE`, `ROWS`: selector constants for the notifications bell button, its unread-count badge (present only while something is unread), and the panel's `.v-list-item` rows.
- A single `describe` with one `it`. Its `beforeEach` visits `/en`, calls `cy.restore()`, then visits `/en` again.
- The test runs these steps in order:
  1. Log in as `user`, then add `product.inStock` to the cart through the UI. The seeded customer already has it in the wishlist, and the test checks that.
  2. As `editor`, call `DELETE /products/:id` through the API. The test expects a "no longer available" toast and a badge reading `2`, with no reload.
  3. Confirm the cart item and the wishlist item are gone.
  4. Open the bell. It should list 2 rows, name the product, and show "Removed from your cart" and "Removed from your wishlist". The badge should clear.
  5. Reload. Both messages are still there and already read.
  6. Delete one with `notification-delete`. After a reload, 1 row remains.
  7. Click `notifications-clear-all`. `notifications-empty` shows, and it still shows after a reload.
  8. Call `POST /products/:id/restore` as `editor` to leave the shop as found.

## Relationships
- Imports `addOpenProductToCart` and `searchAndOpenProduct` from `tests/support/e2e/steps.ts`. Both are used to put the product in the cart through the UI.

## Notes
- The editor acts only through the API. It is the cause, and the customer's bell is the subject of the test.
- The test also uses custom Cypress commands that are not defined in this file (`cy.restore`, `cy.loginAs`, `cy.subjectId`, `cy.subjectProduct`, `cy.apiAs`, `cy.goToCart`, `cy.step`).
- The restore call at the end is not wrapped in any cleanup hook. It runs only if all earlier assertions pass.
