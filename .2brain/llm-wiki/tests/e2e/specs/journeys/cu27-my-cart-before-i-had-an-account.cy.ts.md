---
source: tests/e2e/specs/journeys/cu27-my-cart-before-i-had-an-account.cy.ts
source_sha256: 65f279b950c78a22d97f70d54a3b035aff35c397e927f966afbdd6ee8d921a15
context_sha256: fa94525369c4369e29e33a068cea6a8ca56221a1a6f59f3ffeca31726dc84bed
generated_at: 2026-12-14T13:57:58.587893+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/cu27-my-cart-before-i-had-an-account.cy.ts

## Purpose
Cypress end-to-end journey "CU27 · I filled a cart before I had signed in". It checks that a guest's browser-held cart survives a reload, that checkout is withheld until sign-in, and that signing in merges the guest cart into the account's cart. It also checks how the merge reports problems: lines that were skipped, summed, or short on stock. The file declares `requires-module: account, cart, notifications, products`.

## Key elements
- `MERGE_ALERT` (`[data-test=cart-merge-report]`) and `MERGE_ALERT_CLOSE`: selectors for the merge alert on the cart page and its "Dismiss" button.
- `signInThroughTheForm()`: reads the `user` account with `cy.accountOf('user')` and calls `submitLoginForm(email, password)`.
- `guestAdds(name)`: visits `/en/products`, opens the named product with `searchAndOpenProduct`, and clicks `add-to-cart` once.
- `describe('CU27 …')`: a `beforeEach` visits `/en`, calls `cy.restore()`, and empties the `user`'s server cart with `DELETE /cart/items`. The scenarios below are the ones visible in the provided content:
  - **Kept and merged**:
    - The guest cart shows the nav badge and the guest cart lines, and "Quantity: 2" persists across `cy.reload()`.
    - `cart-checkout` does not exist, and the sign-in link goes to login with `continue=/en/cart`.
    - After sign-in the account cart holds the lines, there is no merge alert, and the `GUEST_CART_KEY` localStorage entry is `null`.
  - **Summed**: the account already holds 1 unit and the guest adds 2, so the line shows "Quantity: 3". The alert says "you chose 2, your cart now has 3" and "already held some of it". It runs an a11y check. Closing the alert keeps it closed after navigating away and back.
  - **Refused**: the editor deletes the product (`DELETE /products/:id`) while it sits in the guest cart. After sign-in the cart is empty, the alert says "you chose 1, your cart now has 0" and "no longer available", and the notifications bell holds one message. A reload removes the alert but not the bell message. The test restores the product afterwards.
  - **Short**: uses `product.lowStock`, with admin API calls to `receive` and `adjust` stock. The merge clamps the line to quantity 1. The alert says "you chose 2, your cart now has 1" and "Only that many could be added", and a `cart-merge-report-short` marker says "Not enough in stock". The cart line has no `cart-line-availability` marker, and a reload removes the alert. The visible content ends partway through this scenario.

## Relationships
- Imports `GUEST_CART_KEY`, `searchAndOpenProduct`, and `submitLoginForm` from `tests/support/e2e/steps.ts`. These cover the storage key checked for the guest cart, product lookup through the storefront, and the login form submission.

## Notes
- The test data is "guarantee" subjects (`product.inStock`, `product.lowStock`), not hard-coded products.
- Besides the imported helpers, the file relies on custom Cypress commands (such as `cy.restore`, `cy.apiAs`, `cy.subjectId` and `cy.step`) that are defined outside this file.
- The header comment documents two further scenarios, **Clamped** (a "Only 1 available" warning on the cart line) and the flag that persists on a short line after a reload. Those scenarios fall in the part of the file not shown here.
- The "Refused" test removes the product from the user's wishlist first. Otherwise the deletion would add a second wishlist notification to the bell.
- State-changing tests undo their changes: they restore the deleted product, and `cy.restore()` runs in `beforeEach`.
