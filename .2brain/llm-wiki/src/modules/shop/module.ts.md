---
source: src/modules/shop/module.ts
source_sha256: 27ab3c4a6d2a20ee6e2d218d84d51677089a724a87b425c9c956fc3ceabe14c6
context_sha256: c3db7e732e46016356bac311538df5df63469cbafa3d026888b10077134ef7bb
generated_at: 2026-12-14T12:43:48.965599+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/shop/module.ts

## Purpose
App-module manifest for the shop tier. It is a plain object satisfying `AppModule`. It loads the shop's settings once at boot, contributes the storefront landing to the Home page, adds two items to the Terms page, and owns the About and FAQ pages with their menu entry. The core only reads `GET /config`, so deleting the module removes the settings load, its readers and those pages without the core noticing. The context map is in `docs/modules/shop.md`.

## Key elements
- **Default export**: the manifest object, checked with `satisfies AppModule`.
  - `name: 'shop'`.
  - `routes`: imported from `./routes`.
  - `navigation`: one entry, `StaticAbout` (label `navigation.label-about`, `plural: 1`, `order: 99`, `Info` icon). The comment says this one entry reaches both prose pages and the legal ones, because they cross-link at the bottom.
  - `responseSchemas`: lazily imports `./response-schemas` and returns `shopResponseSchemas`.
  - `locales`: lazy `en` and `it` JSON dictionaries, wrapped with `dictionary` from `@/kernel/registry`.
  - `slots`:
    - `home`: `[ShopLanding]`, imported statically.
    - `terms-sections`: async components `ShopTermsItem.vue` (the backorder promise) and `ShopAccessibilityStatement.vue` (the accessibility statement).
  - `setup`: calls `loadShop()` as a fire-and-forget `void` promise.
  - `devBlocks`: a "Shop settings" block that links to the docs page and describes the currency, decimal places, ship-to countries, backorder promise and time zone. It also notes the Home landing. It exists only when `import.meta.env.DEV` is true and is `undefined` otherwise.

## Relationships
- `src/modules/shop/shop.ts` provides `loadShop`, which `setup` calls at boot.
- `src/modules/shop/routes.ts` supplies the module's routes.
- `src/modules/shop/components/ShopLanding.vue` is registered in the `home` slot.
- `src/modules/shop/tests/shop.spec.ts` is a neighbor, presumably the module's tests. The file doesn't show what it covers.
- `src/modules/cart/module.ts`, `src/modules/delivery/module.ts`, `src/modules/orders/module.ts` and `src/modules/products/module.ts` are graph neighbors, but this file doesn't reference them directly.

## Notes
- `ShopLanding` is imported statically on purpose. A lazy chunk would arrive after the route's own chunk and shift the page, with content and a scrollbar appearing.
- `loadShop` never rejects. It logs and leaves the shop empty, so the floating promise is safe and the `no-floating-promises` lint rule is disabled for that line.
- The `devBlocks` content is folded away in production builds because Vite replaces `import.meta.env.DEV` with `false`.
