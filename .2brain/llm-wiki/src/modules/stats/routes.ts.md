---
source: src/modules/stats/routes.ts
source_sha256: 5b29c4cffabbb23f3e6486afbe3f35e86843fb779096906e9d2d5e8c20ada3eb
context_sha256: efc01e2cfce4fc0263c8be8a0540b76f1d4c81dc731655753cef33b01f72ea99
generated_at: 2026-12-14T12:52:22.322203+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/stats/routes.ts

## Purpose
Defines the route table for the stats domain: two admin pages, a dashboard and a per-product sales view. Both components are lazy-loaded with dynamic `import()`, so the chart library behind them only downloads when one of the pages is opened.

## Key elements
- **Default export**: an array of `RouteRecordRaw` entries, checked with `satisfies RouteRecordRaw[]`.
- **`StatsDashboard`**: path `sales/stats`, loads `src/modules/stats/views/StatsDashboard.vue`. Title key is `stats-page.page-title`.
- **`StatsProductSales`**: path `sales/stats/products/:productId`, loads `src/modules/stats/views/StatsProductSales.vue`. It sets `props: true`, so `productId` is passed to the component as a prop. Title key is `stats-page.product-sales-title`.
- **Route `meta`**: both routes use `access: 'auth'`, `can: ['read', 'Stats']`, and a `title` i18n key.

## Relationships
- `src/modules/stats/module.ts` is the module entry point in the same directory. This file is a route table and doesn't import the module file or anything else at runtime. It only imports the `RouteRecordRaw` type from `vue-router`.
- `src/modules/stats/tests/routes.spec.ts` is the spec for this route table.
- The view components under `src/modules/stats/views/` are loaded lazily and are not imported eagerly.

## Notes
- The paths have no leading slash, so they are relative. They're presumably nested under a parent route that is registered elsewhere.
- The `read:Stats` permission is granted by the server to manager and admin. The subject has no own-rows rule, so the plain `read` action works as the staff-only door.
- `meta.access`, `meta.can` and `meta.title` are consumed elsewhere, such as a router guard and the title handling. This file only declares them.
