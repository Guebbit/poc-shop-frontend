---
source: src/modules/wishlist/module.ts
source_sha256: 4f4e3e52ad936d30c6ac68cf889f513eda304fd802dafcbaff27b981c354bc90
context_sha256: 5d3db52546385acdf6dd8ae37bb9944cae4c6018a0817a57b52cd519b1debf77
generated_at: 2026-12-14T13:21:23.675514+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/wishlist/module.ts

## Purpose
Module manifest for the wishlist feature. It declares everything the app registry needs from the module (routes, navigation entry, response schemas, locale loaders, loading keys and slot contributions) as an `AppModule` default export. The wishlist holds the visitor's saved products and has one exit into the cart. Its subdomain is `supporting`.

## Key elements
- **Default export** (`satisfies AppModule`): the manifest object, with `name: 'wishlist'`.
- **`routes`**: imported from `./routes` and passed through unchanged.
- **`navigation`**: one entry named `Wishlist`.
  - Label key `navigation.label-wishlist`, `plural: 1`, `order: 75`, `section: 'account'`.
  - Icon is `Heart` from `lucide-vue-next`.
- **`loadingKeys`**: `['wishlist']`.
- **`responseSchemas`**: lazy import of `./response-schemas`, returning `wishlistResponseSchemas`.
- **`locales`**: lazy loaders for `en` and `it`. Each imports its JSON file and wraps it with `dictionary` from `@/kernel/registry`.
- **`slots['product-actions']`**: contributes `WishlistToggle.vue` (the product page's heart) through `defineAsyncComponent`.
- **`devBlocks`**: a "Saved products" block with two lines, both pointing at the `Wishlist` route. Its docs path is `docs/modules/wishlist.md`. It is only set when `import.meta.env.DEV` is true and is `undefined` otherwise.

## Relationships
- **`./routes`** (`src/modules/wishlist/routes.ts`): supplies the `routes` field. Navigation and the dev block refer to the route name `Wishlist`.
- **`src/modules/products/module.ts`**: the products module does not import the wishlist. This manifest adds the heart to the `product-actions` slot instead.
- **`src/modules/cart/module.ts`**: the doc comment describes the wishlist as having "one exit into the cart", and the dev block has a "Move one to the cart" line. This file contains no import of the cart module.

## Notes
- `WishlistToggle` is loaded lazily so it stays out of the eager entry chunk.
- Vite folds `import.meta.env.DEV` to false in a build, so the dev-block text does not reach production.
- The doc comment says deleting the module "costs a convenience, not a capability". It points to `docs/modules/wishlist.md` § "Its neighbourhood" for the context map.
