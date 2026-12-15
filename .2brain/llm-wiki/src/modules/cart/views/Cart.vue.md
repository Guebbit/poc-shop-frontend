---
source: src/modules/cart/views/Cart.vue
source_sha256: c1446648e06101d2d75111a177e2808c9b9e0ca1737845ae412c837368329516
context_sha256: 143a18fc0db84e4e178a84254dcff170097f9cac949f89c2ed10005a89df7aa6
generated_at: 2026-12-14T11:07:21.479821+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/cart/views/Cart.vue

## Purpose
Route-level view for the cart page. It checks whether the visitor is signed in and renders either the signed-in cart or the guest cart. Both carts sit behind the same address. A signed-in cart has shipping, addresses, payment and checkout, which need an account. A guest cart is a plain list kept in the browser.

## Key elements
- **`CartPage` (default export)**: a separate plain `<script>` block that gives the component a stable `name`, for devtools and `<KeepAlive>`. `<script setup>` cannot declare a name itself.
- **`isAuth`**: a ref taken from `useSessionStore()` (`src/infrastructure/session.ts`) through Pinia's `storeToRefs`. It is the only state the view uses.
- **Template**: renders `<SignedInCart v-if="isAuth" />`, otherwise `<GuestCart v-else />`.

## Relationships
- **`src/modules/cart/components/SignedInCart.vue`**: rendered when `isAuth` is truthy.
- **`src/modules/cart/components/GuestCart.vue`**: rendered when `isAuth` is falsy.
- **`src/modules/cart/tests/cart-route-view.spec.ts`**: the spec for this route view. Its contents are not visible here.

## Notes
- The view has no logic of its own beyond the switch. Cart behaviour belongs in the two child components.
- The view does not pass props to either child.
- The session store is imported from `src/infrastructure/session.ts`, which is not among this file's graph neighbors.
