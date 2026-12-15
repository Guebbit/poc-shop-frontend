---
source: src/modules/shop/tests/shop-landing.spec.ts
source_sha256: fa39a7de21dfd42798a8c56b6b21978472e88b0aa7cb813655ba4f5c505d6696
context_sha256: ca9566603a19ffe81ad583da34988420ae831b5872c5971ba8f9f95dfb484779
generated_at: 2026-12-14T12:45:30.205033+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/shop/tests/shop-landing.spec.ts

## Purpose
Vitest spec for `ShopLanding.vue`, the storefront landing that the shop module places in the Home page's `home` slot. It checks that the hero and featured cards render, and that the products button shows only when the build routes `ProductsList`.

## Key elements
- `wireModulesIntoCore()`: called once at module load, before any test runs.
- `routerWith(withProducts)`: builds a `vue-router` memory-history router. It always has a `Home` route at `/:locale`. It adds a `ProductsList` route at `/:locale/products` only when `withProducts` is true. Both routes render nothing.
- `mountLanding(router)`: pushes `/en` and waits for `router.isReady()`. It then mounts `ShopLanding` with the `vuetify`, `i18n` and `router` plugins.
- `beforeEach`: runs `loadLocale('en')`.
- Tests in `describe('ShopLanding')`:
  - With `ProductsList` routed, the first `h2` reads "Welcome to your Vue boilerplate" and the text contains "Starter UI Kit".
  - With `ProductsList` routed, the text contains "Browse products".
  - Without `ProductsList`, the text does not contain "Browse products".

## Relationships
- `src/modules/shop/components/ShopLanding.vue`: the component under test. It is mounted directly.
- `tests/support/unit/wire-modules.ts`: provides `wireModulesIntoCore`, which is invoked at the top of the spec. This file does not show what it does.
- It also imports `i18n` and `loadLocale` from `@/i18n` and `vuetify` from `@/ui/vuetify`, and uses them as mount plugins and for locale setup.

## Notes
- The tests assert English strings, so they depend on the `en` locale and on the dictionary supplying the shop's own copy.
- The router test doubles stand in for the build configuration. Whether `ProductsList` is registered decides if the button appears.
- Each test returns its promise chain, with no `async`/`await`.
