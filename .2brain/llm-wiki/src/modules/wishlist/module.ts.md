---
source: src/modules/wishlist/module.ts
source_sha256: 4f4e3e52ad936d30c6ac68cf889f513eda304fd802dafcbaff27b981c354bc90
context_sha256: 936ba42ffb1df0aaa320a3ba51f9d4e29adf3f2bb18c6f66b46c6cbab4a41694
generated_at: 2026-12-19T11:55:09.724435+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/wishlist/module.ts

## Purpose
Manifest for the `wishlist` module, the visitor's saved products. It declares the module's routes, navigation entry, response schemas, locale loaders and a product-page slot contribution for the app registry. It is typed with `satisfies AppModule`. The doc comment classes it as a `supporting` subdomain and describes it as a saved list with one exit into the cart, so deleting it costs a convenience, not a capability.

## Key elements
- **Default export**: the module object, with these fields:
  - `name`: `'wishlist'`.
  - `routes`: imported from `./routes`.
  - `loadingKeys`: `['wishlist']`.
  - `navigation`: one entry named `Wishlist`. It uses the label key `navigation.label-wishlist`, `plural: 1`, `order: 75`, `section: 'account'` and the lucide `Heart` icon.
  - `responseSchemas`: lazy import of `wishlistResponseSchemas` from `./response-schemas`.
  - `locales`: lazy-loaded `en` and `it` JSON dictionaries, each wrapped with `dictionary` from `@/kernel/registry`.
  - `slots['product-actions']`: an async component, `src/modules/wishlist/components/WishlistToggle.vue`, which is the heart button on the product page.
  - `devBlocks`: a "Saved products" block for development only. It links to `docs/modules/wishlist.md` and has two lines, "My saved products" and "Move one to the cart", both pointing at the `Wishlist` route. It is `undefined` outside dev.

## Relationships
- `./routes` (`src/modules/wishlist/routes.ts`): supplies the `routes` array. The nav entry and dev-block lines refer to the route named `Wishlist`.
- `src/modules/products/module.ts`: the wishlist adds its toggle to the `product-actions` slot, so `products` never imports the wishlist.
- `src/modules/cart/module.ts`: the cart is the wishlist's "one exit". The dev block's "Move one to the cart" line reflects this. The manifest itself has no import from the cart.
- `scripts/audit/spec-gaps/SKILL.md`: an audit skill listed as a graph neighbor. This file has no visible interaction with it.

## Notes
- `devBlocks` is gated on `import.meta.env.DEV`. Vite folds it to false in a build, so none of that text reaches production.
- The slot component is loaded with `defineAsyncComponent` so it stays out of the eager entry chunk.
- Response schemas and locales are dynamic imports, so they are loaded on demand rather than bundled eagerly.
- The doc comment points to `docs/modules/wishlist.md` § "Its neighbourhood" for the context map.
