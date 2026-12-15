---
source: src/modules/wishlist/components/WishlistToggle.vue
source_sha256: 7d44f04bbd77a53ecc8f7bad8ae3faae5061421ad086bc0a80bc011544ea64ee
context_sha256: 3307a097dc4900e7fae2ce98d54bcbb06254fb1e17c62459ac77bc9c5200b716
generated_at: 2026-12-14T13:21:07.453149+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/wishlist/components/WishlistToggle.vue

## Purpose
The heart button on the product page that saves or unsaves a product to the signed-in user's wishlist. The wishlist module's manifest contributes it to the `product-actions` slot, so the products module owns the page and never imports the wishlist. It renders nothing for guests.

## Key elements
- **`product` prop** (`Product`): the product the button saves or unsaves.
- **`isAuth`** (from `useSessionStore`): the whole template sits behind `v-if="isAuth"`, so guests see nothing.
- **`wishlist` / `loading`** (from `useWishlistStore`): `loading` is the in-flight flag, used as the double-click guard through `:disabled`.
- **`useBlockingError()`**: supplies `error`, `reportError` and `clearError`. A failed toggle blocks this one button in place and shows the message in `InlineErrorAlert` (`data-test="wishlist-toggle-error"`).
- **`handleToggle`**: clears any previous error. It then calls `removeFromWishlist(product.id)` if `isSaved(product.id)` is true, and `addToWishlist(product.id)` otherwise. A rejection goes to `reportError`.
- **`onMounted`**: when the user is authenticated, it calls `wishlist.ensureWishlist()` fire-and-forget so the heart knows what is already saved.
- **Template**: a `v-btn` (`data-test="wishlist-toggle"`) with a lucide `Heart` icon. When the product is saved, the icon is filled, the button colour is `secondary`, and the label and `aria-label` switch from `wishlist-toggle.button-save` to `wishlist-toggle.button-unsave` (vue-i18n).

## Relationships
- **`src/modules/wishlist/store.ts`**: provides `useWishlistStore` with `isSaved`, `addToWishlist`, `removeFromWishlist`, `ensureWishlist` and the `loading` state.
- **`src/modules/wishlist/index.ts`**: the module manifest, which contributes this component to the `product-actions` slot. This is inferred from the component's own doc comment.
- **`src/modules/wishlist/tests/wishlist-toggle.spec.ts`**: the spec for this component. The `data-test` attributes are likely its hooks.
- **Outside the module**: it also uses `useSessionStore`, `useBlockingError` and the shared `InlineErrorAlert` molecule.

## Notes
- `ensureWishlist` is shared. A grid mounts one heart per card, and they all wait on the same single read.
- The code comment says `ensureWishlist` never rejects and toasts a failure once, which is why the `void` call carries an ESLint floating-promise suppression.
- A toggle failure is reported inline on the button. A failure to load the wishlist is not shown by this component.
- Success has no separate feedback, because the heart changing state is the feedback.
