---
source: src/modules/products/tests/product-view.spec.ts
source_sha256: 0db479521846202e03944b8fd36c7f93616d6d9b9025a8d6adc6787118082105
context_sha256: fefef3f74b6bf4997e3a08e831e7c614d0b299ad86226b35c3a7f153464a6501
generated_at: 2026-12-14T12:29:02.001592+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/products/tests/product-view.spec.ts

## Purpose
Unit spec that mounts the real product detail page (`ProductTarget.vue`) against a real memory-history router and checks how it renders each product shape the API can return (sold out, preorder, no-withdrawal, barebones, and so on). `watchProduct` is stubbed and the product is seeded straight into the store, so each branch runs quickly without the store's own fetch.

## Key elements
- **`router`**: a `createRouter` with `createMemoryHistory`. It nests `collectModuleRoutes(enabledModules)` under `/:locale`, the same nesting the app router builds.
- **`SlotProbe`**: a stand-in component for the `product-actions` slot. It renders the id of the product it receives, in `[data-test=slot-probe]`.
- **`mountProduct(product, contributions, availability)`**: the main helper.
  - It records availability into the kernel port with `recordAvailability`. The default is `in_stock`, and `null` means the read hasn't landed.
  - It stubs `watchProduct` with `noopWatchHandle`, adds the product to the store and selects it.
  - It mounts `Product` with the router, vuetify and i18n, and provides `SLOTS_KEY` with the given `product-actions` contributions.
- **`beforeEach`**: clears availability, creates a fresh Pinia, loads the `en` locale, and pushes `/en/products/placeholder`.
- **`describe('the shelf')`**: checks the `product-stock` text. Cases are "Sold out", "Preorders full" (a preorder with `out_of_stock`), the shelf count (via `recordStockCount`), plain "In stock", the preorder release year, and the `—` glyph when availability is unknown. It also checks that `product-no-withdrawal` shows only when `noWithdrawal` is set.
- **`describe('the availability-watch slot')`**: uses `WatchProbe` to assert the page passes the contributed watcher `{ productIds: [id], staleTime: 0, withStockCount: true }`.
- **`describe('the product-actions slot')`**: checks that each contributed component renders with the product, and that nothing extra renders with no contributions.
- **`describe('a barebones product')`**: checks that a product with no description falls back to `—`, and that a real description is rendered when present.
- **`signInWith(tenant)`**: signs the viewer in as a customer with the given tenant abilities and no platform abilities. It is used by the `the edit button` block, which is only partly visible here.

## Relationships
- `src/modules/products/views/ProductTarget.vue`: the component under test, mounted as `Product`.
- `src/modules/products/store.ts`: `useProductsStore` supplies `addProduct`, `selectedProductId` and the stubbed `watchProduct`.
- `src/modules/products/availability.ts`: `recordAvailability`, `recordStockCount` and `clearAvailability` set up the stock and availability state the page reads.
- `src/modules/products/tests/product-fixtures.ts`: `aProduct` builds products, and `NO_PRODUCT_ACTIONS` supplies a default `actions` value.
- `tests/support/unit/wire-modules.ts`: `wireModulesIntoCore()` runs at module load.
- `tests/support/unit/watch-handle.ts`: `noopWatchHandle` is the stub's return value.
- `tests/support/unit/fake-session.ts`: `signInForTest` is used by `signInWith`.

## Notes
- Because the fetch is stubbed, the file tests rendering only. It does not test the store's own fetch path.
- Availability is seeded into the kernel port directly, since no module contributes the inventory watcher in this suite.
- The slot context is provided with `SLOTS_KEY as symbol` because the mount options expect a plain symbol rather than an `InjectionKey`.
- The setup mirrors `wishlist-view.spec.ts`.
