---
source: tests/e2e/specs/journeys/cu29b-the-order-answer-got-lost-then-i-edited-the-note.cy.ts
source_sha256: 9092289ea287cb63b2b3b13d4cbb08c3ca2e1e7ebe350f4fca9ae1cdac23661a
context_sha256: fa94525369c4369e29e33a068cea6a8ca56221a1a6f59f3ffeca31726dc84bed
generated_at: 2026-12-14T13:58:40.148145+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/cu29b-the-order-answer-got-lost-then-i-edited-the-note.cy.ts

## Purpose
A Cypress end-to-end journey (CU29b) covering a checkout whose answer is lost and whose note is then edited. The first `POST /cart/checkout` succeeds on the server, but the response is replaced with a 502. The customer edits the order note and presses "Place order" again. The test asserts that the customer never ends up stuck on a button that can never work. They either land on the order that exists or see an empty cart. It requires the modules `account, cart, inventory, orders, products`.

## Key elements
- **`OrderLike`**: a minimal interface (`id`, `status`) for the part of an order this test reads.
- **`clearOpenOrders()`**: lists the seeded `user`'s orders via `GET /orders?pageSize=100` and cancels each one with status `pending`. This stops the account's open-order cap from interfering. Without it, the second request would hit the cap instead of finding the basket gone, which is a different story (CU20).
- **`describe('CU29b · Lost answer, then a different note')`**: contains one test, "does not leave the customer pressing a button that can never work".
  - `beforeEach` visits `/en`, restores the seeded state, then visits `/en` again.
  - The test logs in as `user`, clears open orders, adds a product from the storefront, and opens the cart. It picks the `pickup` shipping method, which needs no address and is enough to enable checkout.
  - It intercepts `POST **/cart/checkout`, records each `idempotency-key` header, and on the first request swaps the real response for a 502 in `request.on('response', ...)`. That models "applied, then lost".
  - After the first click it expects `cart-checkout-error`. Then it types a note into `cart-notes` and clicks checkout again.
  - It asserts that:
    - the second response is not 422;
    - exactly two requests were made;
    - the two keys differ.
  - The final check is that the page shows `#order-target` or has no `cart-item` elements.

## Relationships
- Imports `addToCartFromStorefront` from `tests/support/e2e/steps.ts` and calls it to put a product in the cart before the cart page is opened. This is the only direct dependency visible in the file.

## Notes
- An edited order is a different request body, so it must use a new `Idempotency-Key`. Reusing a key for a different body makes the API answer 422.
- The 502 is injected after the real server responds, so the first checkout really consumes the basket.
- The last assertion accepts either outcome (order page or empty cart) on purpose.
