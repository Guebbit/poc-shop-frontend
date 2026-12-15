---
source: tests/e2e/specs/journeys/cu28-the-merge-answer-got-lost.cy.ts
source_sha256: eef0652f7abf8756edb1dcd84788989eb6cdbf22311c7f316672acd8f23b426e
context_sha256: fa94525369c4369e29e33a068cea6a8ca56221a1a6f59f3ffeca31726dc84bed
generated_at: 2026-12-14T13:58:12.334249+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/cu28-the-merge-answer-got-lost.cy.ts

## Purpose
A Cypress end-to-end journey (CU28) covering a guest who signs in while the response to `POST /cart/merge` is lost. The server applies the merge but the browser receives a 502. The spec checks that the browser keeps the guest cart and retries, and that the retry does not double the quantities. It also checks that signing out ends the pending merge. It requires the `account`, `cart` and `products` modules.

## Key elements
- `GUEST_UNITS` (2): the number of units the guest adds. It is more than one so that a doubled quantity can't be mistaken for a correct one.
- `signInThroughTheForm()`: reads the `user` account with `cy.accountOf` and calls `submitLoginForm`.
- `loseTheFirstMergeAnswer()`: uses `cy.intercept` on `POST **/cart/merge`, aliased `merge`. The first call goes through to the real backend, and its response is then swapped for a 502 with `response.send(502)`. Later calls pass untouched.
- `guestAdds()`: visits `/en/products`, opens `product.inStock` via `searchAndOpenProduct`, clicks add-to-cart `GUEST_UNITS` times, and checks the nav badge.
- `accountHolds(productId)`: calls `GET /cart` as `user` through `cy.apiAs`. It asserts there is exactly one line for the product, with quantity `GUEST_UNITS`.
- Test 1, "keeps the guest cart, and the retry after a reload adds it once":
  - The guest signs in and the page shows "stays on this device".
  - `GUEST_CART_KEY` and `GUEST_MERGE_ATTEMPT_KEY` are still in localStorage, and the server already holds the quantity once.
  - After `cy.reload()`, the merge is sent again, both keys are cleared, and the cart shows one item with the quantity once.
- Test 2, "ends the lost merge with the session...": after the lost merge, `cy.logout()` clears both localStorage keys. The next sign-in sends no merge (`@merge.all` has length 1), and the account cart still holds the quantity once.
- `beforeEach`: visits `/en`, runs `cy.restore()`, and clears the user's cart with `DELETE /cart/items`.

## Relationships
- Imports from `tests/support/e2e/steps.ts`: `GUEST_CART_KEY`, `GUEST_MERGE_ATTEMPT_KEY`, `searchAndOpenProduct` and `submitLoginForm`. These supply the localStorage key names, the product search/open step and the login form submission.

## Notes
- The file's header comment explains why the network is stubbed with `cy.intercept` and not `forceNetworkError`. With `forceNetworkError`, no error reached the app in a live run.
- Server-side state is verified through the API (`accountHolds`), not by reading the page.
- The test relies on the retry using the same `Idempotency-Key`. The file never reads that header directly. It only checks the resulting cart quantities.
