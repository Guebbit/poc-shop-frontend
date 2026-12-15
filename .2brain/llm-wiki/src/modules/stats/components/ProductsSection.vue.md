---
source: src/modules/stats/components/ProductsSection.vue
source_sha256: d605320e6f8c1babfb9081738ab7aff146bc02b694fe1e98af57b80a9c17824c
context_sha256: 20a361da0d44be7dbf41c8dc4931a34a21e5321c777ac134527f21154a289407
generated_at: 2026-12-14T12:49:58.338638+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/stats/components/ProductsSection.vue

## Purpose
Section of the stats dashboard showing top products (a table) and sales by category (one pie chart plus table per currency). Each product row links to that product's own sales page, carrying the selected period along. It is presentational: the parent supplies the API answers and the period.

## Key elements
- **Dual script blocks**: a plain `<script>` sets `name: 'ProductsSection'` (for devtools and `<KeepAlive>`), and `<script setup>` holds the logic.
- **Props**:
  - `products?: ProductStats` (`GET /stats/products`)
  - `categories?: CategoryStats` (`GET /stats/categories`)
  - `period: StatsPeriodChoice`
- **`productLink(productId)`**: builds a locale-aware location with `routerLinkI18n`. It points to route `StatsProductSales` with `productId` as a param and `from`, `to` and `interval` from the period as query.
- **`categoryCharts`** (computed): groups category rows by currency and returns one `ChartModel` per currency. Each has a title from `stats-page.categories-title`, category names as labels, and a single `bar`-kind series of net sales. Values are converted with `Number(...)` only at this boundary.
- **Template**:
  - An empty-state paragraph (`data-test="products-empty"`) shows when there are no products.
  - Otherwise a `v-table` (`data-test="products-table"`) lists title link, units ordered, units reversed, net units and net sales. Net sales are formatted with `formatCurrency(netSales, currency)`.
  - One `ChartWithTable` is rendered per currency chart with `kind="pie"`.
  - Footnotes are shown below the table and the charts.

## Relationships
- **`ChartWithTable.vue`**: renders each category chart, receiving `chart`, `kind="pie"`, `label-title` and `file-name="categories"`.
- **`domain` (`chart.ts`, `period.ts`, re-exported by `index.ts`)**: provides the `ChartModel` and `StatsPeriodChoice` types.
- **`StatsDashboard.vue`**: the consuming view, which supplies the products, categories and period props.
- **`src/modules/stats/index.ts`**: the module entry point.
- **`src/modules/stats/tests/sections.spec.ts`**: tests the section. The `data-test` hooks (`stats-products`, `products-empty`, `products-table`, `product-link`) exist for this.
- **External**:
  - `vFocusableScroll` (the table's scroll container is focusable and labelled)
  - `routerLinkI18n`
  - `formatCurrency`
  - `vue-i18n`
  - `CategoryStats` and `ProductStats` from `@types`

## Notes
- A product in several categories counts in each, so category rows do not sum to the total. The `stats-page.note-categories` footnote says so.
- Charts are split per currency because slices in different currencies cannot share a whole.
- Product rows are keyed by `productId` plus `currency`, so a product can appear once per currency.
- The table has a screen-reader-only `<caption>`. Row headers are the product links, and the links get a taller touch target on small screens (`min-h-11`).
