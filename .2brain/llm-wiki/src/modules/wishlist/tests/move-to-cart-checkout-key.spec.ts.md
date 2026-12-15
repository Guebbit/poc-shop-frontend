---
source: src/modules/wishlist/tests/move-to-cart-checkout-key.spec.ts
source_sha256: c5790c223babb77524a6f4adfa29246f092e0630e50a631cfc785453ab320615
context_sha256: 93e183f56c093212516f838b2e216ca9b7c63fad19c3c52961fce6443eb60963
generated_at: 2026-12-14T13:22:51.606926+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/wishlist/tests/move-to-cart-checkout-key.spec.ts

## Purpose
A Vitest regression test showing that moving a wishlist product into the cart ends a checkout attempt whose answer was lost. The idempotency key follows a fingerprint of the cart, and the move changes the cart. The next "Place order" must therefore send a new key. If it reused the old one, the server could replay the earlier order for a basket that has since changed.

## Key elements
- **`Request` interface**: the shape (`url`, `method`, optional `headers`) of a call as the transport mock sees it.
- **`checkoutsToLose`**: a counter of how many `POST /cart/checkout` calls still reject with `lostAnswer()` before one succeeds with `anOrder()`.
- **`cartReads`**: counts `GET /cart` calls. The first read returns `p1` with quantity 1. Later reads return quantity 2, which simulates the cart after the move.
- **`vi.mock('@/infrastructure/http')`**: replaces `orvalMutator` with a router keyed on `"METHOD url"`.
  - `POST /cart/checkout` loses or succeeds as set by `checkoutsToLose`.
  - `GET /cart` follows `cartReads`.
  - `POST /wishlist/items/p1/move-to-cart` resolves `{ items: [] }`.
  - Any other route returns a cart with `p1` ×2.
- **`lastCheckoutKey()`**: finds the last `/cart/checkout` call on the mocked `orvalMutator` and reads `Idempotency-Key` from the headers in its second argument (the per-call options).
- **`beforeEach`**: clears `sessionStorage`, installs a fresh Pinia, clears mocks, and resets both counters.
- **The test**: it fetches the cart, then makes one checkout whose answer is lost and records its key. It then calls `useWishlistStore().moveToCart('p1')` and checks out again. It asserts that the new key differs from the lost attempt's key.

## Relationships
- `src/infrastructure/http/index.ts`: `orvalMutator` is the mocked transport seam. The generated client, the cart store and the wishlist store above it are real.
- `src/modules/wishlist/store.ts`: provides `useWishlistStore().moveToCart`, the action under test.
- `tests/support/unit/async-answers.ts`: supplies `lostAnswer()`, the rejection used to simulate a lost checkout response.
- `tests/support/unit/wire-modules.ts`: `wireModulesIntoCore()` is called at module load to wire modules into the core.

## Notes
- The header says the file is transport-mocked in the same way as `store.spec.ts`.
- The test depends on the order of `GET /cart` reads. The first read must show one unit and the read after the move must show two, so that the cart fingerprint changes.
- The test also uses the real cart store (`useCartStore` from `@/modules/cart`) and the `aCart` and `anOrder` fixtures. The fixtures file is imported in two separate statements.
