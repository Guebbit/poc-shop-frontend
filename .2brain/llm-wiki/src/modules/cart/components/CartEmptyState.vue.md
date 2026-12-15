---
source: src/modules/cart/components/CartEmptyState.vue
source_sha256: 1ee3b830076f7b64da95f3a424e7d2ae5b8ac2cf19b242bf7a3907dc97683327
context_sha256: eba98aa24c8cc3a228a9f9931fbdc1bb4c3ca655802061836e7dbadb238ddcb0
generated_at: 2026-12-14T10:47:35.998300+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/cart/components/CartEmptyState.vue

## Purpose
The empty-basket state shared by the signed-in and guest carts. It shows a cart icon, an "empty cart" title, and a button leading to the product catalogue. It takes no props, since both carts show the same thing.

## Key elements
- **`<script setup lang="ts">`**: gets `t` from `useI18n()` (vue-i18n) for translations.
- **`ListEmptyState`** (`src/ui/molecules/ListEmptyState.vue`): the wrapper component. It receives `title` (`cart-page.empty-cart`) and `icon` (`ShoppingCart` from `lucide-vue-next`).
- **`#actions` slot**: holds a primary `v-btn` (Vuetify) labelled `cart-page.button-go-to-products`. Its `:to` is `routerLinkI18n({ name: 'ProductsList' })`, imported from `src/i18n/router-link.ts`.

## Relationships
- `GuestCart.vue` and `SignedInCart.vue` are the neighbors in the graph. According to the module doc comment, both show this component when the basket is empty.
- `src/modules/cart/index.ts` is also a graph neighbor. Nothing in this file shows how the two are connected.

## Notes
- The button links to the `ProductsList` route through `routerLinkI18n`, so the link goes through the i18n-aware router helper instead of a plain route object.
- All visible text comes from the `cart-page.*` i18n keys. Nothing is hardcoded.
