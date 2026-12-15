---
source: src/modules/cart/module.ts
source_sha256: 516fec28d211652a9af40a346b3607556861a289cf8989b91efaf3005eaece7d
context_sha256: 8e06bc312facd555c37eecb4eeed65a7a8e2ff45b7b9d6fdb4277f53e0250d59
generated_at: 2026-12-14T10:52:28.272483+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/cart/module.ts

## Purpose
The cart module's manifest for the app registry (`AppModule`). It declares the cart's routes, its pinned nav entry (with a count badge and a money detail), onboarding tours, lazy response schemas, locale loaders and slot contributions. It also augments a few shared types so the cart's own settings and slot name are removed along with the folder.

## Key elements
- **Default export (`satisfies AppModule`)**: the manifest, with `name: 'cart'`, `loadingKeys: ['cart']` and `routes`.
- **`navigation` entry `Cart`**: label `navigation.label-cart`, `order: 80`, `section: 'account'`, `pinned: true`, icon `ShoppingCart`.
  - **`badge()`**:
    - Watches the signed-in viewer's id (`immediate`, `flush: 'post'`). For each new viewer it calls `cartStore.seedAfterSignIn()`, and failures go to `useAmbientError()`.
    - A second watch on `isAuth` calls `clearCheckoutDrafts()` when a session ends (`wasAuth && !auth`).
    - It returns `badgeQuantity` from the cart store.
  - **`detail()`**: a computed that formats `badgeMoney` (total and currency) with `formatCurrency`, or returns `undefined` when there is no money value.
- **`tourDefinitions` / `tours`**: defines a `checkout` tour (version 1). Its steps are `lines`, `summary`, `notes`, `total` and `place-order`. It also adds a `cart` step (target `pinned-Cart`, order 30) to the `welcome` tour.
- **`responseSchemas`**: lazy import of `cartResponseSchemas` from `./response-schemas`.
- **`locales`**: lazy `en` and `it` JSON dictionaries.
- **`slots`**: lazy `AddToCartButton.vue` into `product-actions`, and `CartStorageRows.vue` into `privacy-storage`.
- **`devBlocks`**: dev-only help text for the cart, linking to `docs/modules/cart.md`. It is `undefined` outside `import.meta.env.DEV`.
- **Type augmentations**:
  - `RuntimeConfig.CART_STOCK_POLL_SECONDS`.
  - `ImportMetaEnv.VITE_CART_STOCK_POLL_SECONDS`.
  - The `cart-notices` entry in `SlotNames`. It receives `{ refreshSignal }`, a counter raised after a refused checkout.

## Relationships
- **`src/modules/cart/routes.ts`** and **`src/modules/cart/store.ts`**: the manifest uses the routes directly. The store (`useCartStore`) supplies the seeding action and the badge values.
- **`src/modules/cart/composables/use-checkout-draft.ts`**: provides `clearCheckoutDrafts`, called on sign-out.
- **`src/modules/cart/tests/module-badge.spec.ts`** and **`src/modules/cart/tests/module-badge-account-switch.spec.ts`**: tests of the badge behaviour, including switching accounts.
- **`src/modules/products/module.ts`**: the products module owns the `product-actions` slot that the cart fills, so `products` never imports the cart.
- **`src/modules/orders/module.ts`**: the orders module owns the purchase-hold notice placed in `cart-notices`, so `cart` never imports it. `orders` imports `cart` (for the reorder button).
- **`src/modules/wishlist/module.ts`**: the wishlist module imports the cart for its move-to-cart exit.
- **Other neighbours** (`src/modules/account/module.ts`, `src/modules/addresses/module.ts`, `src/modules/delivery/module.ts`, `src/modules/payments/module.ts`, `src/modules/shop/module.ts`): the file's own comments say checkout needs price, stock, address and shipping to agree, and that other modules point at it. The file imports none of these.
- **`scripts/audit/spec-gaps/SKILL.md`**: appears in the dependency graph. The file shows no interaction with it.

## Notes
- The seed watch tracks the viewer's **id**, not just `isAuth`. This makes an account switch without a sign-out re-seed. `flush: 'post'` makes the seed run after the store's per-person reset.
- Checkout drafts are cleared only on a real sign-out. A page reload starts signed out and is restored shortly after, so the draft is kept.
- Currency formatting is done in the manifest, not the store, so it follows the active locale.
- The `declare module` blocks must name the exact interface being merged, so they use `RuntimeConfig` and `SlotNames`.
