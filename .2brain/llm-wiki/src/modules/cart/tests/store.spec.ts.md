---
source: src/modules/cart/tests/store.spec.ts
source_sha256: 267ad60297c5487fdb19855317b222c7cb8c0dc72d9825e646a63cc801da73f8
context_sha256: e9383df6bf8e4942c02151a06423bef32c30888f27918afceee58625276f74eb
generated_at: 2026-12-14T11:06:23.915272+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/cart/tests/store.spec.ts

## Purpose
Vitest unit tests for `useCartStore` (`../store`). The cart store owns real state: each action replaces the local cart with the payload the API returned. The file guards three rules stated in its header: `clearCart()` uses its own bodyless `DELETE /cart/items` URL, separate from `removeCartItem`'s `DELETE /cart/items/:productId`. The summary getters must survive an unfetched cart. Checkout must report both outcomes, because the backend emits `checkout_completed` and `checkout_failed` and the funnel is built across the two repos.

## Key elements
- **Fixtures**
  - `CART`: one line (`p1`, quantity 2) with EUR summary and a `standard` shipping option.
  - `EMPTY_CART`: the cart after its last line is removed.
  - `ORDER`: built with `anOrder(...)` from `CART`.
  - `aProduct(id, requiresShipping)`: a catalogue product payload.
  - `cartTotalling(totalPrice)`: a `GET /cart` answer with a given total.
- **`RESPONSES`**: canned answers for every mocked endpoint (cart, summary, added, updated, removed, cleared, checkedOut, reordered, shippingSet, product). Each is validated once against its generated orval response schema (`contractBody` / `contractResponse`), so a fixture that drifts from the contract fails the whole file.
- **`vi.mock('@api', …)`**: replaces the API client functions (`getCart`, `getCartSummary`, `addCartItem`, `updateCartItemByProductId`, `deleteCartItemByProductId`, `clearCart`, `setCartShippingMethod`, `checkout`, `reorder`, `getProductById`) with `vi.fn` defaults resolving to `RESPONSES`.
- **`apiFailure(status)` / `apiFailure409()`**: reject with the `aProblem` error envelope, not an `Error`. `apiFailure409` returns the problem rather than a rejected promise.
- **`lastIdempotencyKey()`**: reads the `Idempotency-Key` header off the latest `apiCheckout` call.
- **`signInAs(id?)`**: sets the session store's `viewer` directly (or signs out when `id` is `undefined`) and awaits `nextTick`, since the store's watcher reads `viewer.id`.
- **`describe('useCartStore')`**: `beforeEach` sets a fresh Pinia and clears mocks. The visible cases cover:
  - `fetchSummary`: seeds `badgeQuantity` (units, not lines) and `badgeMoney`. A 401 reads as "no cart", leaving the badge empty. Any other failure, such as a 500, rejects.
  - The state before any fetch: `cart`, `cartSummary` and `cartShipping` are undefined and `cartItems` is `[]`.
  - `fetchCart`: stores the payload and derives items and summary from it.
  - `addCartItem`: sends the product and the quantity to add, then replaces the local cart.
  - "what stock did to a write": `lineWarnings` keeps a stock warning per product until that line is written again. A background `fetchCart` doesn't wipe it, and removing the line clears it.
  - `updateCartItem`: starts with the product in the path and only the quantity sent. Further cases follow in the rest of the file.

## Relationships
- **`src/modules/cart/store.ts`**: the system under test (`useCartStore`).
- **`src/modules/cart/tests/cart-fixtures.ts`**: provides `anOrder`, used to build `ORDER`.
- **`tests/support/unit/orval-fixture-schema.ts`**: provides `contractBody` and `contractResponse` for schema-checking fixtures against `@api/schemas`.
- **`tests/support/unit/fixtures.ts`**: provides `aProblem` for the error envelope.
- **`tests/support/unit/async-answers.ts`**: provides the `answered` helper and the `Answer` type, used to type mocked API answers.

## Notes
- The API client's rejection contract is an error envelope, not an `Error`. This is why `apiFailure` carries an eslint-disable for `prefer-promise-reject-errors`.
- Fixtures go through schema validation at module load, so a contract change breaks the whole file rather than one test.
- Tests return promises (`.then` chains) instead of using `async/await`.
