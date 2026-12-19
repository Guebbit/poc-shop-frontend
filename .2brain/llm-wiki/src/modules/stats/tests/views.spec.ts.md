---
source: src/modules/stats/tests/views.spec.ts
source_sha256: db839cefe1dfd5a79f844751ee18839d10a89a717cd03f5ae3cd78b4c417d58e
context_sha256: a4fb7dc391ccf684b16e9d49c5105c444c3e2cb5b9bba09d2611618bbcdfeddc
generated_at: 2026-12-19T11:47:14.210303+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/stats/tests/views.spec.ts

## Purpose
Vitest spec for the two stats pages, `StatsDashboard` and `StatsProductSales`, with the stats store stubbed. It checks when each page loads, which period it loads with, how a failed load appears, and where a product page links. The child blocks the pages compose have their own specs.

## Key elements
- **`makeRouter()`**: builds a memory-history router. It uses the real module route tree (`collectModuleRoutes(enabledModules)`) under `/:locale`, plus a stand-in `SalesOrders` route at `sales/orders`.
- **`MermaidStub`**: replaces the `MermaidChart` component with a `<pre data-test="stub-chart">` marker.
- **`SERIES`**: a `ProductSeries` fixture for product `p1` ("Kibble") with one bucket, in the Europe/Rome zone.
- **`mountDashboard(router, url)` / `mountProduct(router, url)`**: navigate the router, mount the page with the router, vuetify and i18n plugins, and resolve to the wrapper after `flushPromises()`. `mountProduct` passes `productId: 'p1'`.
- **`answerProductWith(series)`**: spies on `store.loadProductSales`. The spy sets `store.productSeries` and resolves with the series.
- **`describe('StatsDashboard')`** covers:
  - With no period in the URL, it loads the last 30 days with a `day` interval.
  - The default period ends on today in the shop's time zone, not the browser's. The test uses Pacific/Kiritimati with a faked `Date`.
  - It opens on the period given in the URL query.
  - Applying the `stats-preset-last-7` preset triggers a reload.
  - A rejected load renders the error in `stats-load-error`.
- **`describe('StatsProductSales')`** covers:
  - It loads for the URL's period and shows `product-title`.
  - The default period uses the shop time zone.
  - The `view-orders` link points to `/sales/orders` with `productId`, `paidFrom` and `paidTo` query params.
  - A product with zero units shows `sold-nothing`, and the product id replaces the missing title.
  - The URL query stays in step with the period shown.

## Relationships
- Mounts `src/modules/stats/views/StatsDashboard.vue` and `src/modules/stats/views/StatsProductSales.vue`, the units under test.
- Uses `useStatsStore` from `src/modules/stats/store.ts` and spies on `loadDashboard` and `loadProductSales`. It never hits the real API for stats.
- `tests/support/unit/wire-modules.ts` provides `wireModulesIntoCore()`, called at module load.
- `tests/support/unit/fixtures.ts` provides `aProblem`, used to build the rejected error.
- Also imports `resetShop` and `aShop` from the shop module's test helpers. `getShop` from `@api` is mocked to return the shop time zone.
- `tests/unit/app/development-panel.spec.ts` is listed as a neighbor. This file does not directly reference it.

## Notes
- `@api` is partially mocked: only `getShop` is replaced and the rest of the module is kept.
- Time-zone tests use `vi.useFakeTimers({ toFake: ['Date'] })`. `afterEach` restores real timers.
- `beforeEach` creates a fresh Pinia, resets the shop, defaults the shop zone to Europe/Rome, and loads the `en` locale.
