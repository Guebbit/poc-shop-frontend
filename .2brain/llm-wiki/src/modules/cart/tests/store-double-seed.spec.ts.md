---
source: src/modules/cart/tests/store-double-seed.spec.ts
source_sha256: 2f12f216ec666cba24c4f385908940937f1bd8c6c0d2be1c0bc88de4aade9115
context_sha256: a8a01e04a0981fec43931d9c8293a4fdd3d9337bbb141cb452736db93b32a05a
generated_at: 2026-12-14T11:05:26.061880+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/cart/tests/store-double-seed.spec.ts

## Purpose
A Vitest spec verifying that calling the cart store's `seedAfterSignIn()` twice concurrently sends the guest cart to the server only once. The second call joins the first, so the server never sees the same key twice and the shopper doesn't get a false "stays on this device" warning for a merge that is actually working.

## Key elements
- `wireModulesIntoCore()`: called at module load, before the mock is registered.
- `vi.mock('@api', ...)`: replaces the whole cart API surface (`getCart`, `getCartSummary`, `addCartItem`, `updateCartItemByProductId`, `deleteCartItemByProductId`, `clearCart`, `mergeCart`, `setCartShippingMethod`, `checkout`, `reorder`) with `vi.fn()` stubs.
- `freshStore` / `disposeAll`: from `trackStores()`. `freshStore()` creates a tracked store, and `afterEach` calls `disposeAll()`.
- `beforeEach`: clears `localStorage`, activates a new Pinia, and runs `vi.resetAllMocks()`.
- The single test, `describe('a sign-in')` → "sends the guest cart once, however many times the shell asks to seed":
  - Adds a guest item (`p1` × 2) to the store.
  - Holds `mergeCart` open behind a `gate()` promise.
  - Stubs `getCartSummary` to resolve.
  - Calls `seedAfterSignIn()` twice without awaiting.
  - Resolves the gate and awaits both calls with `Promise.allSettled`.
  - Asserts `mergeCart` was called exactly once.

## Relationships
- `cart-fixtures.ts`: supplies `aCart(...)`, used to build the merge response and the summary.
- `track-stores.ts`: supplies `trackStores()` for store creation and cleanup.
- `tests/support/unit/async-answers.ts`: supplies `gate`, `answered` and the `Answer` type. These control when `mergeCart` resolves and wrap the mocked responses.
- `tests/support/unit/wire-modules.ts`: supplies `wireModulesIntoCore()`, which is invoked at import time.

## Notes
- The first `seedAfterSignIn()` call stays in flight because the merge promise is gated. Both calls therefore overlap, and that overlap is what the test depends on.
- `vi.resetAllMocks()` runs in every `beforeEach`, so mock return values must be set inside each test.
