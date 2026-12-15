---
source: src/modules/cart/components/GuestCart.vue
source_sha256: de1dab6732191812548f5f52ee704c4607418581ccd1d8606a4bd49d4e8c1cce
context_sha256: fb1c9324e6f66f8fbc7a71f609fb9a93e898b4a3e213de8e1bbc87881dd61ecb
generated_at: 2026-12-14T10:48:11.777979+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/cart/components/GuestCart.vue

## Purpose

The cart a signed-out visitor sees. It lists the lines kept in the browser and prices them with one batched product read. It has no shipping, address or payment, since checkout needs an account. It offers a sign-in link that returns the visitor to this page, where the same lines are waiting in the real cart. A product the read no longer returns stays in the cart, marked "No longer available" with a Remove button. Only the shopper drops a line.

## Key elements

- **`guestLines` / `guestQuantity`**: reactive guest lines and unit count, taken from the cart store via `storeToRefs`.
- **`useProductLines()`**: supplies `loadProducts`, `productOf`, `titleOf`, `lineLabel` and `isRemoved`, which join lines to products and prices.
- **`refreshLines`**: runs on `onMounted`. It clears any load error, resets `readAnswered`, reads the products behind the lines, and sets `readAnswered` only if the locale is unchanged. Failures go to `reportLoadError`.
- **`readAnswered`**: true only after a full read in the language still on screen. It gates `isGone`, so a failed or language-canceled read is never taken as "product gone".
- **`isGone` / `isOffSale`**: `isGone` is `readAnswered && isRemoved(id)`. `isOffSale` is `purchasable === false`. They drive the two warning chips in the `badges` slot of each line card (`guest-cart-line-removed`, `guest-cart-line-unavailable`).
- **`allPriced`, `currency`, `itemsTotal`**: `allPriced` is true when every line has a product. `currency` is the first price currency found, falling back to `shopCurrency`. `itemsTotal` sums `multiplyDecimal(price, quantity)` with `sumDecimals`, before shipping. The summary shows the total only when `allPriced` is true.
- **`signInTo`**: a link to the `Login` route with `continue: route.fullPath`, built with `linkIfRouted`. It is `undefined` when there is no account module, which hides the button.
- **`stepLine` / `removeLine`**: call `cartStore.updateGuestItem` and `cartStore.removeGuestItems`.
- **`handleClearCart`**: a `singleFlight` wrapper that asks `useDialogStore().confirm` and then calls `cartStore.clearGuestCart()` if accepted.
- **`availabilityWatchers`**: components from the `availability-watch` slot. They are rendered with `guestProductIds` and a 30 s `stale-time`.
- **`quantityAvailableOf`**: reads `quantityAvailable` from `availabilityOf`. `undefined` means no limit or not yet loaded.
- **Template**: shows `CartEmptyState` when there are no lines. Otherwise it shows an `InlineErrorAlert`, a `CartLineCard` per line with an optional per-line warning `v-alert`, and a summary card with item count, total quantity and the total.

## Relationships

- **`src/modules/cart/components/CartEmptyState.vue`**: rendered when `guestLines` is empty.
- **`src/modules/cart/components/CartLineCard.vue`**: renders each line. It receives title, image, quantity, unit price, currency and `can-decrease`/`can-increase`. It emits `step` and `remove`, and takes a `#badges` slot.
- **`src/modules/cart/composables/use-line-warning-text.ts`**: `useLineWarningText(titleOf)` gives the per-line stock warning text.
- **`src/modules/cart/domain/index.ts` / `src/modules/cart/domain/guest-cart.ts`**: supply `MAX_GUEST_LINE_QUANTITY` and the `GuestCartLine` type, imported from `../domain`.
- **`src/modules/cart/store.ts`**: `useCartStore` provides the guest state and the write actions.
- **`src/modules/cart/views/Cart.vue`**, **`src/modules/cart/index.ts`**: the surrounding cart module. The visible content does not show how they use this component.
- **`src/modules/cart/tests/guest-cart-view.spec.ts`**: the related test spec, with the component marked by `data-test` hooks such as `guest-cart`.
- Outside the cart module, it uses `@/modules/products` (`useProductLines`, `availabilityOf`), `@/modules/shop` (`shopCurrency`), and the `availability-watch` slot (via `useSlot`).

## Notes

- `can-increase` requires the quantity to be below `MAX_GUEST_LINE_QUANTITY` and below the known available stock. When availability is unknown, only the max applies.
- `availability-watch` is a slot because `inventory` owns the availability read and the cart module cannot depend on it.
- The signed-in cart marks off-sale lines "Not available right now", and this view mirrors that with the `isOffSale` chip.
- Lines whose product is gone or off sale are never removed automatically.
