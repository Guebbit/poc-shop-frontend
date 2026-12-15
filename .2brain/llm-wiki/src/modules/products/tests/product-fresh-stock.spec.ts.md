---
source: src/modules/products/tests/product-fresh-stock.spec.ts
source_sha256: 008414fa7e25b0f1eacfc83263f1f0ce859db914640aecffab725ca3427b482c
context_sha256: 8ca7c366098f50e3c43ebc80e243e74c0013c130f46337fd1560bba45fff743b
generated_at: 2026-12-14T12:28:30.161746+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/products/tests/product-fresh-stock.spec.ts

## Purpose
Integration-style Vitest spec for the product page's stale-while-revalidate behavior. When a product was already read (for example by a list) inside the store's five-minute cache window, opening the page still refetches: the cached copy renders immediately and the fresh response replaces it. The spec also checks that `invalidateProductsCache` ends the window early. It uses the real Pinia store, the real page and the real module routes. Only `@api`'s `getProductById` is mocked.

## Key elements
- `vi.mock('@api', ...)`: keeps the original `@api` exports and replaces `getProductById` with `vi.fn()`.
- `router`: a memory-history router with a `/:locale` parent route. Its children come from `collectModuleRoutes(enabledModules)`.
- `serverHolds(title)`: returns a resolved mock response for product `p1`. The response has price `9.99`, currency `EUR` and `NO_PRODUCT_ACTIONS`.
- `openPage()`: mounts `ProductTarget.vue` with `id: 'p1'` and the router, Vuetify and i18n plugins.
- `shownTitle(wrapper)`: returns the page's text.
- `beforeEach`: sets up a fresh Pinia, resets the `getProductById` mock, loads the `en` locale, and navigates to `/en/products/p1`.
- Test `opening the product page`:
  - Primes the store with `fetchProduct('p1')` ("Widget").
  - Mounts the page while the server now answers "Widget v2".
  - Asserts the page first shows "Widget" and not "Widget v2".
  - After `flushPromises`, asserts `getProductById` was called twice and the page shows "Widget v2".
- Test `invalidateProductsCache`:
  - Asserts a second `fetchProduct` is served from cache (one API call).
  - After `invalidateProductsCache()`, asserts the next fetch calls the API again (two calls).
  - Asserts the `['products']` entries still exist in the shared `queryClient` cache.

## Relationships
- `src/modules/products/store.ts`: supplies `useProductsStore` and `invalidateProductsCache`, the units under test.
- `src/modules/products/views/ProductTarget.vue`: the real page, mounted as `Product`.
- `src/modules/products/tests/product-fixtures.ts`: provides `NO_PRODUCT_ACTIONS` for the mocked response.
- `tests/support/unit/wire-modules.ts`: `wireModulesIntoCore()` is called at module load, before the mock and router setup.
- `tests/support/stub.ts`: `asStub` casts the partial response object to the `getProductById` return type.
- Also imports `queryClient`, `i18n`/`loadLocale`, `vuetify`, `collectModuleRoutes` and `enabledModules` from the app.

## Notes
- The header says product availability is a separate read, covered by `src/modules/inventory/tests/use-watch-availability.spec.ts`, so it is not tested here.
- The header also says the shopper's own cart and checkout writes end the window early. This file only tests the explicit `invalidateProductsCache()` call.
- The tests use promise chains and return the promise rather than using `async`/`await`.
