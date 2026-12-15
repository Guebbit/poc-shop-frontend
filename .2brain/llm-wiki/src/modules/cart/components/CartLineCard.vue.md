---
source: src/modules/cart/components/CartLineCard.vue
source_sha256: ed4ee765e1b835bfea745365488d910e926d161b9efddb5a7130796eb543dc2c
context_sha256: a8d6390ba3fcd92502cdc8130c9517506fd3ec9f203b65a86464ed8e2859be59
generated_at: 2026-12-14T10:47:42.972606+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/cart/components/CartLineCard.vue

## Purpose
A presentational card for one cart line, shared by the signed-in and guest carts. It shows the product image, title, priced line, quantity (announced as a status), optional badges, and the decrease/increase/Remove controls. It holds no cart rules: what can be stepped and what a line costs arrive as props, and every action leaves as an event. The two carts differ only in the rules they pass in.

## Key elements
- **Props**
  - `title`, `quantity`, `currency` and `testPrefix` are required.
  - `imageUrl` and `unitPrice` are optional.
  - `canDecrease` and `canIncrease` are required booleans that enable the steppers.
  - `removeDisabled` is optional and disables Remove while a write is in flight.
  - `testPrefix` is `'cart' | 'guest-cart'`.
- **Slot `badges`**: availability or legal chips rendered right after the quantity, inside the status paragraph.
- **Emits**
  - `step(delta: -1 | 1)` fires when a stepper is pressed.
  - `remove()` fires when Remove is pressed.
- **Line price**: shown only when `unitPrice` is defined. It renders `unit × quantity = total`, using `formatCurrency` and `multiplyDecimal`. When `unitPrice` is absent, no price is guessed.
- **Image**: rendered with `LazyImage` at 72×72 with empty `alt`, since the title already names the product. A missing `imageUrl` shows the placeholder.
- **Test hooks**: `<testPrefix>-item`, `-decrease`, `-increase`, `-remove` and `-line-price`.

## Relationships
- `GuestCart.vue` and `SignedInCart.vue` are the owners. Each supplies its own step and remove rules through the props, handles the emitted events, and slots in badges. The `testPrefix` values `'guest-cart'` and `'cart'` match the two carts.
- `cart-line-card.spec.ts` tests the card, using the test hooks above.
- `src/modules/cart/index.ts` is a graph neighbor. The file content shows no direct interaction with it.
- Outside the cart module, it uses `formatCurrency`, `multiplyDecimal`, `LazyImage`, `vue-i18n` and `lucide-vue-next` icons. It renders Vuetify `v-card` and `v-btn`.

## Notes
- The quantity paragraph has `role="status"`, so stepper changes are announced. The badges are inside it, so a line turning short is announced without a live region per row.
- Button `aria-label`s use the `cart-page.*-named` i18n keys with the product `title` as `id`. The visible Remove text and the quantity label come from `cart-page.button-remove` and `cart-page.label-quantity`.
- The stepper icons are `aria-hidden`.
