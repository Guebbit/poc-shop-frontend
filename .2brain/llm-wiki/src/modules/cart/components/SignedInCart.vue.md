---
source: src/modules/cart/components/SignedInCart.vue
source_sha256: db6b6f320fd8e33ab5697f735adc777fcf259f5820256d04c8c145aebd7b5d8e
context_sha256: 4fc6ff67460f50c3919456470f5530be605e2224271f502243286c4d92fe1722
generated_at: 2026-12-14T10:48:50.062924+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/cart/components/SignedInCart.vue

## Purpose
The cart page for a signed-in visitor. It renders the store's cart lines and summary, and it drives shipping-method selection, address and payment choice, checkout notes, and checkout itself. It also shows the refusal states a failed checkout leaves behind. A debounced local stepper (`useLineQuantity`) sits on top of the store's quantity update, so rapid clicks collapse into one request per line.

## Key elements
- **Named script block**: `export default { name: 'SignedInCart' }` gives the SFC a stable name for devtools and `<KeepAlive>`. A separate `<script setup lang="ts">` holds the logic.
- **Store bindings**: actions from `useCartStore()` (`fetchCart`, `updateCartItem`, `removeCartItem`, `clearCart`, `setShippingMethod`, and `checkout` aliased as `placeOrder`). Reactive state via `storeToRefs`: `cart`, `cartItems`, `cartSummary`, `cartShipping`, `loading`. `loading` guards checkout and clear against double-clicks.
- **`useProductLines()`**: batched product join (`loadProducts`, `productOf`, `titleOf`, `lineLabel`, `statusOf`) reading the shared products dictionary.
- **`shipsLater` / `hasLaterLine`**: flag preorder or backordered lines so the page can say once, near the shipping choice, that a faster method does not bring them forward.
- **`shippingMethodId`**: mirrors `cart.shipping.selected` through a `watch`. A second `watch` persists each change with `setShippingMethod`. On failure it classifies the error with `classifyCheckoutError`, shows a toast (weight-range or generic message) and reverts to the previous choice.
- **`firstReadSettled`**: until the first cart read settles, the page shows a skeleton rather than the empty state, so the footer does not drop when lines arrive.
- **`shippingMethodRequiresAddress` / `shipToCountries`**: values mirrored out of `ShippingSelector`, because `cart` may not reach `delivery`'s store directly. `shipToCountries` narrows `AddressPicker`'s add-address dialog.
- **Checkout form refs**: `addressId`, `billingAddressId`, `paymentMethodId` and `notes`. The first, third and fourth are seeded from `readCheckoutDraft(viewer.id)`. A `watch` writes `notes`, `paymentMethodId` and `addressId` back with `writeCheckoutDraft`.
- **`shipsToAddress`**: true for a physical basket under a method that needs an address. Only then can billing be "same as shipping".
- **`canCheckout`**: requires `cart.checkoutable`. If nothing ships to an address, a billing address must be chosen. If shipping is required, a method must be chosen, plus an address when the method demands one.
- **`useCheckoutRefusals`**: exposes `insufficientStockLines`, `unavailableLines`, `openOrderIds`, `holdSignal`, `checkoutError`, `resetRefusals` and `handleRefusal`. A refused shipping method clears `shippingMethodId`.
- **Stock-refusal watch**: reloads product details for the refused lines, because "off sale" and "removed" are read from products. A failed read is swallowed.
- **`shortfallText`**: builds the per-line message for a refused line (fewer left, none left, or off sale).
- **`privacyLink`**: a router-resolved link to `StaticPrivacy`, or `undefined` if the build has no `site` module, in which case the title is plain text.
- **`cartNotices`**: `useSlot('cart-notices')` renders notices other modules contribute above the lines, such as the purchase-hold notice from `orders`.

## Relationships
- **`src/modules/cart/store.ts`**: source of cart state and all cart write actions.
- **`CartEmptyState.vue`, `CartLineCard.vue`, `MergeReportAlert.vue`**: child components for the empty state, each line and the merge report.
- **`use-line-quantity.ts`**: the debounced stepper and its clamping.
- **`use-checkout-refusals.ts`**: refusal state and handling.
- **`use-cart-stock-poll.ts`, `use-cart-focus-refresh.ts`**: imported to keep the cart fresh.
- **`use-checkout-draft.ts`**: `readCheckoutDraft`, `writeCheckoutDraft` and `clearCheckoutDrafts`.
- **`use-line-warning-text.ts`**: per-line warning text.
- **`../domain`** (`checkout-errors.ts`, `index.ts`): `MIN_LINE_QUANTITY`, `classifyCheckoutError` and the `CheckoutShortfallLine` type.
- **`src/infrastructure/utils/logger.ts`**: listed as a graph neighbour. The visible part of the file does not show how it is used.
- **Other modules**: `delivery` (`ShippingSelector`), `payments` (`PaymentMethodSelector`), `addresses` (`AddressPicker`) and `products` (`useProductLines`). It also uses the session store for the viewer, plus `useDialogStore`, `singleFlight`, `sendKeepalive`, `useBlockingError` and `formatCurrency`.

## Notes
- `cart` does not depend on `site`, so the privacy link is looked up through the router (`localizedLinkIfRouted`) rather than imported.
- The checkout draft is stored in the tab's own storage. Per the file's comments, checkout and logout (`module.ts`) drop it. The `watch` skips writes when there is no `viewer`, and the draft read falls back to `readCheckoutDraft('')`.
- `canCheckout` uses the cart's own `shipping.required` flag rather than re-deriving it from the lines, because the server has already decided.
