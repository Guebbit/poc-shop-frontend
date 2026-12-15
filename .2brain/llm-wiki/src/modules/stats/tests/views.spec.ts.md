---
source: src/modules/stats/tests/views.spec.ts
source_sha256: c9d4a65e35ee8b84fd6cdefd944a65e44fc8cdd94e2279fa90f93259ecb9cd6f
context_sha256: a4fb7dc391ccf684b16e9d49c5105c444c3e2cb5b9bba09d2611618bbcdfeddc
generated_at: 2026-12-14T12:55:07.260660+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/stats/tests/views.spec.ts

## Purpose
Vitest spec for the two stats pages, `StatsDashboard` and `StatsProductSales`, with the stats store stubbed and the chart component replaced by a marker. It covers when each page loads, which period it loads with, what a failed load looks like, and where a product page links. The blocks the pages compose are tested in their own specs.

## Key elements
- `makeRouter()` builds a memory-history router. It uses the real module routes (`collectModuleRoutes(enabledModules)`) under `/:locale`, plus a stand-in `SalesOrders` route at `sales/orders`, because this module only links to that page.
- `MermaidStub` replaces `MermaidChart` with `<pre data-test="stub-chart">`.
- `SERIES` is a sample `ProductSeries`. It is for product `p1`, titled "Kibble", with one bucket (3 ordered, 1 reversed) and Europe/Rome day buckets.
- `mountDashboard(router, url)` and `mountProduct(router, url)` push the URL, mount the page with the router, Vuetify and i18n plugins and the chart stub, then `flushPromises()`. `mountProduct` passes `productId: 'p1'`.
- `answerProductWith(series)` spies on `store.loadProductSales`. The spy sets `store.productSeries` and resolves with the series.
- `beforeEach` sets a fresh Pinia and loads the `en` locale.

`StatsDashboard` tests:
- With no period in the URL, `loadDashboard` is called once with `interval: 'day'` and a `to`/`from` span of 29 days, i.e. the last 30 days.
- A period in the query string (`from`, `to`, `interval`) is passed to `loadDashboard` unchanged.
- Clicking `[data-test=stats-preset-last-7]` triggers a second load with a `day` interval.
- A rejected load, built with `aProblem(500, ...)`, shows its message in `[data-test=stats-load-error]`.

`StatsProductSales` tests:
- The page calls `loadProductSales('p1', period)` using the period from the URL and renders the title in `[data-test=product-title]`.
- `[data-test=view-orders]` links to `/sales/orders` with `productId`, `paidFrom` and `paidTo` in the query.
- If the product sold nothing, `[data-test=sold-nothing]` appears. With no frozen title, the product id is shown instead.
- The router's current query keeps `from`, `to` and `interval` in step with the period shown.

## Relationships
- `src/modules/stats/store.ts`: `useStatsStore` is imported, and its `loadDashboard` and `loadProductSales` actions are spied on. The test also sets `productSeries` directly.
- `src/modules/stats/views/StatsDashboard.vue` and `src/modules/stats/views/StatsProductSales.vue`: the components under test.
- `tests/support/unit/wire-modules.ts`: `wireModulesIntoCore()` is called at import time so the module registry is wired before the routes are collected.
- `tests/support/unit/fixtures.ts`: supplies `aProblem` to build the rejected error.
- `tests/unit/app/development-panel.spec.ts`: no interaction is visible in this file.

## Notes
- The tests return promises instead of using `async/await`.
- The dashboard's default period is checked as a 29-day difference between `to` and `from`, which equals a 30-day inclusive range.
- Because the router uses the real module routes, the tests depend on the enabled-modules configuration as well as the views.
