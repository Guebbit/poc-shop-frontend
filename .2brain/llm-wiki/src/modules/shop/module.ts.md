---
source: src/modules/shop/module.ts
source_sha256: 27ab3c4a6d2a20ee6e2d218d84d51677089a724a87b425c9c956fc3ceabe14c6
context_sha256: 3090ceec35633e023d384c884a8ac3db2c6445169404194dcdc78933ac63ea9f
generated_at: 2026-12-19T11:43:37.104558+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/shop/module.ts

## Purpose
App-module manifest for the shop tier: a plain object that satisfies `AppModule`. It loads the shop's settings at boot, validates the response, and contributes the storefront landing to the Home page. It also adds two items to the Terms page and owns the About and FAQ pages with their menu entry. Deleting the module removes all of this together, and the core (which reads `GET /config`) doesn't notice.

## Key elements
- **Default export** (`satisfies AppModule`), named `'shop'`. It has these fields:
  - `routes`: imported from `./routes`.
  - `navigation`: one entry, `StaticAbout` (label `navigation.label-about`, order 99, `Info` icon). It reaches both prose pages, and the legal pages too, because they cross-link at the bottom.
  - `responseSchemas`: lazy-loads `shopResponseSchemas` from `./response-schemas`.
  - `locales`: lazy-loaded `en` and `it` JSON dictionaries, wrapped with `dictionary` from `@/kernel/registry`.
  - `slots.home`: `[ShopLanding]`, which is statically imported.
  - `slots['terms-sections']`: async components `ShopTermsItem.vue` (backorder promise) and `ShopAccessibilityStatement.vue`.
  - `setup`: calls `loadShop()` (from `./shop`) as a fire-and-forget promise.
  - `devBlocks`: a "Shop settings" block that links to `docs/modules/shop.md` and the Home route. It is dev-only.

## Relationships
- `src/modules/shop/shop.ts` provides `loadShop`, which `setup` calls at boot.
- `src/modules/shop/components/ShopLanding.vue` fills the `home` slot. The other two components in the `terms-sections` slot are loaded lazily.
- `src/modules/shop/routes.ts` provides the routes for the module's pages.
- `src/modules/shop/tests/shop.spec.ts` is the shop module's spec file.
- `src/modules/cart/module.ts`, `src/modules/delivery/module.ts`, `src/modules/orders/module.ts`, `src/modules/products/module.ts` and `src/modules/stats/module.ts` are sibling module manifests of the same shape. Nothing in this file imports them.
- `scripts/audit/spec-gaps/SKILL.md` is an audit-tooling neighbor. This file doesn't reference it directly.

## Notes
- `ShopLanding` is imported statically on purpose. It is the Home page, and a lazy chunk would arrive after the route's own and shift the page (content and a scrollbar appearing).
- `loadShop` never rejects. It logs and leaves the shop empty, so the floating promise in `setup` is safe, and the `no-floating-promises` lint rule is disabled for that line.
- `devBlocks` is gated on `import.meta.env.DEV`. Vite folds it to `false` in a build, so no dev text reaches production.
- The context map is at `docs/modules/shop.md`.
