---
source: src/modules/cart/tests/store-interleavings.spec.ts
source_sha256: 86ddb11eca8a02482c807a7cb31ecd7d66d9a705f752a3d53d9994521fa11431
context_sha256: 22a33c0320bc7e94299ff86bb77fd5f22dda0aee53ca0b2ca4962a526f0eec64
generated_at: 2026-12-14T11:05:42.668410+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/cart/tests/store-interleavings.spec.ts

## Purpose
Vitest spec for the cart store covering interleavings that currently hold: answers delivered in order, an answer arriving for the same person still on the tab, and the rule that every write to the basket ends the in-progress checkout attempt (its idempotency key). Cases that currently fail (older answer overwriting a newer one, a previous person's answer landing in the next person's store) are deliberately excluded, since a failing test cannot be carried by the suite. It complements `store.spec.ts`, which covers what a single call does; this file covers what two calls do to each other.

## Key elements
- `vi.mock('@api', ...)`: replaces all cart API functions (`getCart`, `getCartSummary`, `addCartItem`, `updateCartItemByProductId`, `deleteCartItemByProductId`, `clearCart`, `mergeCart`, `setCartShippingMethod`, `checkout`, `reorder`) with `vi.fn()`.
- `SERVER_CART`: default cart (`p1` x2) that mocked reads and writes resolve with.
- `beforeEach`: clears `localStorage`, sets a fresh Pinia, resets mocks, and re-arms every API mock to resolve with `answered(...)` values.
- `afterEach`: calls `disposeAll()` to dispose tracked stores.
- `freshStore` / `disposeAll`: from `trackStores()`, creates tracked stores for cleanup.
- `lastKey()`: returns the `Idempotency-Key` header of the most recent `checkout` API call.
- Describe "answers that arrive in the order the requests left":
  - An `it.each` control over six action pairs (add/update, update/updateOther, read/update, shipping/read, update/remove, update/clear). It issues both actions, answers them in order, and expects the store's cart to equal the later answer.
  - A case where the shell moves on (the viewer's email changes) but the same person stays on the tab. The late read answer is still applied.
- Describe "the checkout attempt a write to the basket ends":
  - `WRITES`: a table of store actions. These are `addCartItem`, `updateCartItem`, `removeCartItem`, `clearCart`, `setShippingMethod`, `reorder`, `mergeGuestCart`, `seedAfterSignIn` (with a guest cart), and a successful `checkout`. After a lost-answer checkout followed by any of these, the next checkout must carry a different key.
  - Plain reads (`fetchCart`, `fetchSummary`) leave the key unchanged.
  - A read returning a different basket changes the key.
  - A write the server refused (422) leaves the key unchanged.

## Relationships
- `cart-fixtures.ts`: supplies `aCart` and `anOrder` builders for server answers.
- `cart-interleave.ts`: supplies `ACTIONS`, `issue` (starts an action and returns a handle with `answer` and `settled`), `signInAs`, and the `CartStore` type.
- `track-stores.ts`: supplies `trackStores()` for store creation and disposal.
- `tests/support/unit/async-answers.ts`: supplies `answered` (resolved-answer wrapper) and `lostAnswer` (simulates a checkout whose response was lost).
- `tests/support/unit/wire-modules.ts`: `wireModulesIntoCore()` is called at import time to wire modules before the tests run.

## Notes
- The "lost answer" setup recurs: the test does `fetchCart`, makes `checkout` reject with `lostAnswer()`, records `lastKey()`, performs the action under test, then checks the next checkout's key.
- In the `WRITES` test, the initial read returns a smaller basket (`p1` x1) than the write's answer. This ensures the write itself changes the order, rather than a read doing so.
- `anOrder` is imported in a separate statement from the other `cart-fixtures.ts` import.
