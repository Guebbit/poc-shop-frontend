---
source: src/modules/inventory/components/PreorderProductsTable.vue
source_sha256: 748b7192f480ac522509642d14c85fd3501822d2e0c6f15ab4d531207cd45e4b
context_sha256: 7ab6ff0dcfe707ca2feadc207c5b63b7eb4b9dd412ced225ccf507bfb09fa0b5
generated_at: 2026-12-14T11:15:00.282455+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/inventory/components/PreorderProductsTable.vue

## Purpose
The first tab of the preorder board. It shows one row per product sold as a preorder. Each row joins two reads by product. The first is the product's allowance (limit, outstanding, left) from `inventory`. The second is where its units stand (waiting, allocated, shipped, canceled, late) from `delivery`. "Outstanding" means units still owed, not units sold, so it falls when stock is allocated. A row can link to the product's edit form, which is the only place a release date can be moved. The table doesn't preview what a later date would do to buyers who already paid.

## Key elements
- **Two script blocks.** A plain `<script>` sets the component `name` to `PreorderProductsTable`. `<script setup>` holds the logic, because it can't declare a name itself.
- **`showOrders` emit.** Carries `(productId, title)` when a row's "fulfillment orders" button is pressed. The second tab uses it to narrow to that product.
- **`rows`.** Computed as `preorderRows(preorderLevels, summaries)`. The result is ordered worst first.
- **Local paging.** `PAGE_SIZE = 10`, with `page`, `pageRows` and `pageTotal`. Both reads hold the whole short list, so paging is client-side.
- **`loading`.** True while either the allowance read or the summaries read is in flight.
- **`load()`.** Runs `inventoryStore.fetchPreorderLevels()` and `loadSummaries()` together with `Promise.all`. A failure is toasted via `notifyErrorMessages`. It is called on mount.
- **`headers`.** Columns for title, release date, first promised, limit, outstanding, left, ordered, states and an actions column. Most are marked `synthetic`.
- **`STATE_COUNTS` / `countsOf(row)`.** Return only the non-zero state counts, each with its label key. The `late` chip is shown in the error color.
- **`editLink(productId)`.** Returns a router link to `ProductEdit` only if `session.can('update', 'Product')` is true and the route exists (`linkIfRouted`). Otherwise it returns `undefined`, and the "move date" button is not rendered.
- **Template.**
  - A `v-empty-state` shows when there are no rows and nothing is loading.
  - Otherwise a `DataTable` with per-column slots is shown, followed by `ListPagination`.
  - A missing level or summary is shown as `EMPTY_VALUE`.
  - The limit column falls back to `inventory-page.unlimited` when `backorderLimit` is null or undefined.

## Relationships
- `src/modules/inventory/store.ts` provides `useInventoryStore`, which supplies `preorderLevels`, `loading` and `fetchPreorderLevels`.
- `src/modules/inventory/domain/index.ts` and `src/modules/inventory/domain/preorder-rows.ts` provide `preorderRows` and the `PreorderRow` type. The component imports them from the domain barrel to join allowances with summaries.
- `src/modules/inventory/views/PreordersBoard.vue` hosts this table as its first tab and listens for `showOrders`. This is implied by the emit's description and not shown in this file.
- `src/modules/inventory/tests/preorder-products-table.spec.ts` is the spec for this component. The template exposes `data-test` hooks such as `preorder-products`, `preorder-product-row`, `preorder-outstanding`, `preorder-show-orders` and `preorder-move-date`.
- `src/modules/inventory/index.ts` is a neighbor in the graph. This file doesn't import it directly.
- `src/infrastructure/utils/logger.ts` is a graph neighbor, but this file doesn't use it. Error toasts go through `notifyErrorMessages` instead.

## Notes
- Page state is not clamped. If the row count shrinks after a reload, `page` can point past the last page.
- The edit button's visibility depends on both the viewer's permission and whether the build ships the `ProductEdit` route.
- `editLink` is called twice per row in the template, once for `v-if` and once for `:to`.
