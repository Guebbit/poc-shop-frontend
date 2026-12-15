---
source: src/modules/wishlist/tests/store.spec.ts
source_sha256: e3d1ee462b034a44c86c8d31ac9a187c5d7c96697cbfb64e28e5a87860a32e24
context_sha256: 524bf7934cb636b48411da806a6bf49e91460bad8a099b71e82727ccbc0d0504
generated_at: 2026-12-14T13:23:29.564279+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/wishlist/tests/store.spec.ts

## Purpose
Vitest spec for the wishlist Pinia store (`useWishlistStore`). It covers the store's id-set state, whole-list replacement from API responses, and its one cross-module effect: `moveToCart` refetches the cart it wrote into. The spec mocks only the HTTP transport. The generated client, the cart store and the wishlist store are all real, so the tests check coordination between them.

## Key elements
- **`responses`**: a per-test record mapping `METHOD /url` keys to canned answers. `beforeEach` resets it to defaults for `GET /wishlist`, `POST /wishlist/items`, `DELETE /wishlist/items/p1`, `POST /wishlist/items/p1/move-to-cart` and `GET /cart` (an empty `aCart([])`).
- **`vi.mock('@/infrastructure/http')`**: replaces `orvalMutator` with a router that looks up `responses[key]`.
  - A `Promise` answer is returned as-is, so a test can stage a transport failure with `Promise.reject(...)`.
  - Any other answer is validated through `parseOrvalFixture(method, url, answer)`.
- **`requestedUrls()`**: returns the URLs of every mocked request, in call order. Most assertions use it.
- **`beforeEach`**: creates a fresh Pinia, clears mocks and resets `responses`.
- **Test groups**
  - `fetchWishlist`: replaces the list, and `isSaved` answers true or false by product id.
  - `addToWishlist`: POSTs `{ productId }` to `/wishlist/items`. The store renders the list the API returned, so `p2` is also saved.
  - `removeFromWishlist`: renders the API's answer rather than a local guess.
  - `moveToCart`:
    - Resolves `[]` when nothing blocks the move.
    - Resolves the warnings and keeps the line saved when stock held the move back (`MERCHANDISE_OUT_OF_STOCK`).
    - On success, drops the saved line and makes `/cart` the last request.
  - `ensureWishlist`:
    - Concurrent calls and later calls cost one `/wishlist` read.
    - A failed read toasts once via `useNotificationsStore().addMessage` and resolves.
    - A failed read is not cached, so the next call reads again.
  - `when the person changes`: clearing `session.viewer` empties `items`, and the next `ensureWishlist` reads again.

## Relationships
- **`src/infrastructure/http/index.ts`**: `orvalMutator` is mocked here, and the mock's recorded calls are inspected for URL, method and body.
- **`src/modules/cart/tests/cart-fixtures.ts`**: `aCart` supplies the `GET /cart` fixture used to check the post-move cart refresh.
- **`tests/support/unit/orval-fixture-schema.ts`**: `parseOrvalFixture` validates canned responses against the API schema.
- **`tests/support/unit/wire-modules.ts`**: `wireModulesIntoCore()` is called once at module load, before the tests run.
- **`src/modules/wishlist/store.ts`**: the unit under test (`useWishlistStore`).

## Notes
- Because the responses are schema-validated, a fixture that drifts from the generated API shape fails in the mock rather than in the store.
- The failed-read toast test uses `mockRejectedValueOnce` with an `{ status, errors: [{ message }] }` shape and expects the toast to be called with `'down'`. The retry test instead stages `Promise.reject(new Error('down'))` through `responses`.
- The person-change test awaits `nextTick()` after changing `session.viewer`, so the store's reaction can run before the assertions.
- The session store and the notifications store (from `@guebbit/vue-toolkit`) are used directly: the first drives the person-change test and the second is spied on for the error toast.
