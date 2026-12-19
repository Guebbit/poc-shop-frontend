---
source: src/modules/cart/tests/add-to-cart-button.spec.ts
source_sha256: f0f7460d58e69d8d5eb438a7be2b241f3124d10442905277eeccd8d7c7510b65
context_sha256: e8476e2cd9a0d6728e025650ef82afadf9b2a5de023e595a6cd74645e732c9a3
generated_at: 2026-12-19T11:21:41.719365+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/cart/tests/add-to-cart-button.spec.ts

## Purpose
Vitest unit spec for the cart module's `AddToCartButton` component, the button the cart module contributes to the product page's `product-actions` slot. The button is mounted on its own with a product as its prop. The hosting product page is tested in the `products` module, not here.

## Key elements
- **`vi.mock('@api', …)`**: wraps only `addCartItem` in `vi.fn(actual.addCartItem)`. It calls through to the real implementation unless a test overrides it. Most tests spy on the store's own `addCartItem` action instead. Only the in-flight-guard test needs a genuinely pending API call, because `cart.loading` is real TanStack-tracked state.
- **`wireModulesIntoCore()`**: called at module level to wire modules into the core.
- **Fixtures**:
  - `EMPTY_CART` is a `CartResponse` with no items. It is the resolved value of stubbed cart writes.
  - `IN_STOCK` is a `Product` with `NO_PRODUCT_ACTIONS`.
- **`signIn()`**: calls `signInForTest()` and sets `viewer` on the session store, so the button is enabled for a signed-in customer.
- **`mountButton(product, answer?)`**: records availability through `recordAvailability` (default `in_stock`), then mounts `AddToCartButton` with the vuetify and i18n plugins.
- **`beforeEach`**: runs `clearAvailability()` and `localStorage.clear()`, creates a fresh pinia, and awaits `loadLocale('en')`.
- **`describe('the shelf')`** covers what the button shows for each availability:
  - No button (`[data-test=add-to-cart]` absent) for sold-out, off-sale (`purchasable: false`), and full-allowance preorder products.
  - A disabled button until availability is known.
  - "Preorder" text for a preorder with allowance left.
  - "Add to cart" for a backorder, with no `add-to-cart-promise` line.
  - An enabled button for in-stock products, for signed-in users and guests alike.
- **`describe('a guest adding')`** covers the guest path:
  - It writes to `cart.guestLines` and never calls the store's `addCartItem`.
  - It increments an existing line.
  - It shows an in-place `add-to-cart-error` once `MAX_GUEST_LINES` is reached.
  - It shows a WARNING toast ("No more can be added right now") when stock held the whole add back.
  - It shows a success toast ("Product added to cart.") otherwise.
- **`describe('adding')`** covers signed-in adds:
  - It calls `addCartItem(productId, 1)` and never calls `fetchCart`.
  - A server response with `MERCHANDISE_NOT_ENOUGH_STOCK` warnings gives the WARNING toast. Otherwise it gives the success toast.
  - A stale in-memory `cart.cart` from a previous account does not change the quantity sent.
  - A test for disabling the button during an in-flight cart write begins here, but its body is not shown.

## Relationships
- **`src/modules/cart/components/AddToCartButton.vue`**: the component under test, found through `[data-test=add-to-cart]`, `add-to-cart-promise` and `add-to-cart-error`.
- **`src/modules/cart/store.ts`**: `useCartStore` supplies `guestLines`, `cart`, `fetchCart` and `addCartItem`. The tests spy on these and assert against them.
- **`src/modules/cart/domain/index.ts`**: provides `MAX_GUEST_LINES`, used to fill the guest list to its limit.
- **`tests/support/unit/wire-modules.ts`**: `wireModulesIntoCore` is called at load time.
- **`tests/support/unit/fake-session.ts`**: `signInForTest` is used by `signIn()`.
- **`tests/support/unit/mounted-vm.ts`**: `nextRenderTick` is imported.
- **Other imports**: the `products` module (`recordAvailability`, `clearAvailability`, `NO_PRODUCT_ACTIONS`), the session store, `@guebbit/vue-toolkit` notifications (`useNotificationsStore`, `EToastType`), `@/i18n` and `@/ui/vuetify`.

## Notes
- Adding is "add", not "set". The server grows an existing line, so the client sends one unit and never computes a total from the cart it holds.
- The guest cart lives in `localStorage`, which outlives a test's pinia. `beforeEach` therefore clears it explicitly.
- Toast assertions read the first entry of `useNotificationsStore().messages`.
