---
source: src/modules/cart/composables/use-line-warning-text.ts
source_sha256: 0b40e31dcc44bbf4b5939039da4f8713d7dd4e14fd6db2d292bd28402e0ca036
context_sha256: c0e45c451a22e47be2f350b7870638646994f63a994ee392f623860d07a4fd15
generated_at: 2026-12-14T10:50:11.547549+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/cart/composables/use-line-warning-text.ts

## Purpose
A Vue composable that produces the user-facing sentence describing what stock availability did to a cart line's last write (for example, the line was set to 20 instead of the requested 25, or the product cannot be bought right now). It is shared by the signed-in cart and the guest cart so both show the same wording.

## Key elements
- `useLineWarningText(titleOf)`: the only export. It takes `titleOf`, a function that maps a product ID to a product title, and returns a reader function.
- Returned reader `(productId) => string | undefined`:
  - Returns `undefined` when the cart store's `lineWarnings` has no entry for the product, meaning the last write landed as asked.
  - If `warning.code === 'MERCHANDISE_OUT_OF_STOCK'`, it returns the i18n message `cart-page.warning-out-of-stock` with `{ title }` taken from `titleOf(productId)`.
  - For any other warning, it returns `cart-page.warning-not-enough-stock` with `{ requested, resulting }` taken from the warning.

## Relationships
- `../store` (`src/modules/cart/store.ts`): reads `lineWarnings` from `useCartStore()`, using `storeToRefs` so lookups stay reactive.
- `vue-i18n`: `useI18n().t` translates the messages, so the text follows the active language.
- `GuestCart.vue` and `SignedInCart.vue`: the two cart components this composable is shared between. Each is expected to supply its own `titleOf`. This file does not import them.
- `src/modules/cart/index.ts`: listed as a graph neighbor, but this file shows no direct interaction with it.

## Notes
- It must be called inside a component `setup` or another injection context, because it uses `useI18n` and `useCartStore`.
- Any warning code other than `MERCHANDISE_OUT_OF_STOCK` is shown as the "not enough stock" message. The `requested` and `resulting` values are passed to the translation as-is.
- The translated string is computed each time the reader is called. It is not cached.
