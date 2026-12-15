---
source: src/modules/cart/tests/add-to-cart-button.spec.ts
generated_at: 2026-12-14T10:53:22.956571+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/cart/tests/add-to-cart-button.spec.ts

## Purpose
Vitest spec for the cart module's "add to cart" button, which the cart module contributes to the product page's `product-actions` slot. The button is mounted on its own with a `product` prop. The host product page is tested in the `products` module, not here.

## Key elements
- **`vi.mock('@api', ...)`**: wraps only `addCartItem` in `vi.fn(actual.addCartItem)`, so it calls through to the real implementation unless a test overrides it. Most tests spy on the store's `addCartItem` action instead. The wrapper exists for the in-flight-guard test, which needs a genuinely pending API call because `cart.loading` is real TanStack-tracked state.
- **`wireModulesIntoCore()`**: called once at module level to wire the modules into the core.
- **`EMPTY_CART`**: a `CartResponse` with no items. Stubbed cart writes resolve with it.
- **`IN_STOCK`**: the default `Product` fixture, built with `NO_PRODUCT_ACTIONS`.
- **`signIn()`**: gets the session store, calls `signInForTest()`, and sets a `customer` viewer.
- **`mountButton(product, answer)`**: records availability via `recordAvailability` (default `in_stock`), then mounts `AddToCartButton` with the vuetify and i18n plugins.
- **`beforeEach`**: clears availability, clears `localStorage`, installs a fresh pinia, and loads the `en` locale.
- **`describe('the shelf')`**: covers when the button renders and whether it is enabled.
  - No button for out-of-stock, off-sale, or full-allowance preorder products.
  - A disabled button while availability is still unknown.
  - Preorder and backorder products can be bought. The preorder button says "Preorder", and the backorder button says "Add to cart" with no promise line.
  - In-stock products can be bought, by signed-in users and guests alike.
- **`describe('a guest adding')`**: covers guest behavior, using the `data-test` hooks `add-to-cart` and `add-to-cart-error`.
  - Writes to `cart.guestLines` without calling the server action.
  - Increments an existing line.
  - Shows an in-place error once `MAX_GUEST_LINES` is reached.
  - Shows a warning toast ("No more can be added right now") when stock held back the whole add, and a success toast ("Product added to cart.") otherwise.
- **`describe('adding')`**: covers a signed-in user adding.
  - Sends exactly one unit via `addCartItem(id, 1)` and does not call `fetchCart`.
  - Shows a warning toast when the server response carries a `MERCHANDISE_NOT_ENOUGH_STOCK` warning, and a success toast otherwise.
  - Ignores a stale in-memory `cart.cart`, so a previous account's line never changes the quantity sent.
  - A test follows that disables the button while a cart write is in flight (the visible content is cut off there).

## Relationships
- **`src/modules/cart/components/AddToCartButton.vue`**: the component under test.
- **`src/modules/cart/store.ts`**: `useCartStore` supplies `guestLines`, `cart`, `addCartItem` and `fetchCart`. Tests spy on these and seed state directly.
- **`src/modules/cart/domain/index.ts`**: supplies `MAX_GUEST_LINES` for the guest line-limit test.
- **`tests/support/unit/wire-modules.ts`**: `wireModulesIntoCore`.
- **`tests/support/unit/fake-session.ts`**: `signInForTest`, used by `signIn()`.
- **`tests/support/unit/mounted-vm.ts`**: `nextRenderTick` is imported.
- **Outside the neighbor list**:
  - The `products` module supplies `recordAvailability`, `clearAvailability` and the `NO_PRODUCT_ACTIONS` fixture.
  - `@guebbit/vue-toolkit` supplies the notifications store and `EToastType`.
  - The session store (`useSessionStore`) is imported from `@/infrastructure/session.ts`.
  - `@/i18n` and `@/ui/vuetify` supply the i18n and Vuetify plugins.

## Notes
- The guest cart persists in `localStorage`, which outlives a test's pinia, so `beforeEach` clears it explicitly.
- Add semantics: `POST /cart/items` means "add" and the server does the arithmetic. The client sends one unit and never computes `existing + 1`.
- Asserts use `data-test` attributes (`add-to-cart`, `add-to-cart-error`, `add-to-cart-promise`) rather than text or component selectors.
- The "sold out" and "off sale" cases hide the button entirely, because the product's chip already communicates the state.
