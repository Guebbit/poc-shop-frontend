---
source: src/modules/cart/tests/store-late-answer.spec.ts
source_sha256: c565f89575bf0236e3d44502cdbf0f1a7b738b46d8cc654a3ba9aa9bca57d9ab
context_sha256: 22a33c0320bc7e94299ff86bb77fd5f22dda0aee53ca0b2ca4962a526f0eec64
generated_at: 2026-12-14T11:05:50.076324+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/cart/tests/store-late-answer.spec.ts

## Purpose
Vitest spec verifying that the cart store never shows a response to the next person (or to nobody) when it arrives after the tab has moved on from the person who requested it. The store's per-person reset acts as a barrier for all in-flight requests, so person A's cart, badge quantity and merge report must never appear for B.

## Key elements
- **`wireModulesIntoCore()`**: called at the top of the file, before the mocks and tests.
- **`vi.mock('@api', ...)`**: replaces the cart API surface (`getCart`, `getCartSummary`, `addCartItem`, `updateCartItemByProductId`, `deleteCartItemByProductId`, `clearCart`, `mergeCart`, `setCartShippingMethod`, `checkout`, `reorder`) with `vi.fn()` mocks.
- **`freshStore` / `disposeAll`**: from `trackStores()`. `freshStore()` creates a tracked store, and `afterEach` calls `disposeAll()`.
- **`beforeEach`**: clears `localStorage`, activates a new Pinia, and resets all mocks.
- **Parameterised test (`it.each`)**: for the cart read, a quantity step (`update`), an add to cart and a shipping pick, it signs in as `a`, issues the request, signs in as `b`, then delivers the answer. It expects `store.cart` and `store.badgeQuantity` to be `undefined`.
- **Logout test**: a late cart read delivered after `signInAs()` with no argument leaves `store.cart` undefined.
- **Late badge test**: a gated `getCartSummary` is resolved after switching to `b`, and `store.badgeQuantity` stays undefined.
- **Late merge test**: `A` adds a guest item and starts `mergeGuestCart()` with a gated `mergeCart`. After switching to `b`, the merge resolves. Expected: `store.cart` is undefined and `store.mergeReport` is `[]`.

## Relationships
- `cart-fixtures.ts`: `aCart` builds the cart payloads (and its `.summary`) used as late answers.
- `cart-interleave.ts`: `signInAs` switches the active person. `issue` starts a request on the store, returning an object with `answer` and `settled`. `ACTIONS` maps action names (`read`, `update`, `add`, `shipping`) to requests.
- `track-stores.ts`: `trackStores` supplies store creation and cleanup.
- `tests/support/unit/async-answers.ts`: `gate` creates a deferred promise (with `resolve`), `answered` wraps a value as a resolved API answer, and `Answer` is the type of that answer.
- `tests/support/unit/wire-modules.ts`: `wireModulesIntoCore` is called once at module load.

## Notes
- The badge and merge tests swallow rejections (`.catch(() => undefined)`) on the pending call, so they only assert on the final store state.
- The merge test uses `vi.waitFor` to confirm `mergeCart` has been called before switching people.
