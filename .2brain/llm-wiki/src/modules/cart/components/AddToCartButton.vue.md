---
source: src/modules/cart/components/AddToCartButton.vue
source_sha256: a600cb52da8e7014985129661560ad4039b0c297924b19ea1f68abfb273279c0
context_sha256: da456508be3c0bc015072f600d71e22b69d77ad41c1e2cbeb48e7f7cf615c67f
generated_at: 2026-12-14T10:47:28.318092+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/cart/components/AddToCartButton.vue

## Purpose
The product page's "add to cart" button. The cart module's manifest contributes it to the `product-actions` slot, so the products module owns the page and never imports the cart. A signed-in visitor's add goes to the server cart. A guest's add goes to a list kept in the browser. Failures block this one action in place through `InlineErrorAlert` rather than raising a toast.

## Key elements
- **Prop `product: Product`**: the product to add one unit of.
- **`shelf`** (computed): `shelfStateOf(product, availabilityOf(product.id), new Date())`. It is `undefined` while availability is loading.
- **`unbuyable`** (computed): true when `shelf` is `out-of-stock`, `preorders-full` or `off-sale`. The button is not rendered then, because the product's chip explains why. An unknown shelf state is not treated as unbuyable.
- **`label`** (computed): "Preorder" when `shelf === 'preorder'`, otherwise "Add to cart". Both come from i18n keys under `add-to-cart-button.*`.
- **`useBlockingError()`**: supplies `error`, `reportError` and `clearError` for the inline alert.
- **`handleAddToCart`**: clears any previous error, then branches on `isAuth`.
  - Guest: calls `addToGuestCart`.
  - Signed in: calls `cartStore.addCartItem(product.id, 1)`. If the answer has `warnings` (the server clamped the quantity), it shows a WARNING toast. Otherwise it shows a success toast. A rejection goes to `reportError`.
- **`addToGuestCart`**: calls `cartStore.addGuestItem(product.id, 1)`.
  - If that returns falsy, the guest list is full, and it reports the `guest-full` error.
  - If `cartStore.lineWarnings[product.id]` is set, stock held the add back, and it shows a WARNING toast.
  - Otherwise it shows a success toast.
- **Template**: a `v-btn` with `data-test="add-to-cart"`, disabled while `shelf` is undefined or the cart store's `loading` is true. It sits above `InlineErrorAlert` with `data-test="add-to-cart-error"`.

## Relationships
- **`../store` (`src/modules/cart/store.ts`)**: provides `useCartStore`. The component uses `addCartItem`, `addGuestItem`, `lineWarnings` and `loading`. `loading` is read through `storeToRefs` and acts as the double-click guard.
- **`src/modules/cart/index.ts`**: the module manifest that contributes this component to the `product-actions` slot, according to the file's own doc comment.
- **`src/modules/cart/tests/add-to-cart-button.spec.ts`**: the spec for this component. The `data-test` attributes are likely its hooks, but the spec's contents are not visible here.

## Notes
- The quantity added is always 1. The comments say `POST /cart/items` is "add", so the server grows an existing line. The component never reads the local cart and then increments it.
- A clamped or held-back add is a WARNING toast, not an error. Only failures put the inline alert on the button.
- `loading` must stay behind `storeToRefs`. Destructuring it directly off the store would lose reactivity.
- The component also depends on `@/modules/products` (`availabilityOf`, `shelfStateOf`), the session store (`isAuth`), `useBlockingError`, `InlineErrorAlert` and the toolkit's notifications store.
- Per the comment, the error flow is documented in `docs/understand/request-flow.md`.
