---
source: src/modules/stats/store.ts
source_sha256: cd77a94d4478d1f1757b06a538834b2b9bdb274f2212afb2261eea3d44e35bfe
context_sha256: 4472601c63689ee5a6addb1bf061e0258d5e96e2775e1b74da826ab669e579dd
generated_at: 2026-12-14T12:52:35.995509+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/stats/store.ts

## Purpose
Pinia store (`useStatsStore`) for the stats domain. It holds the last answer from each read-only stats endpoint for the sales dashboard and for the per-product sales page. Nothing is cached across periods, because the API answers `no-store` on purpose (these are the shop's takings). The store does no arithmetic or currency conversion. It keeps what the endpoint returned so it can't disagree with the invoices.

## Key elements
- `useStatsStore`: setup-style Pinia store with id `'stats'`. It uses `useStructureRestApi` (resourceKey `'stats'`, shared `queryClient`) for the `loading` flag and the `fetchAny` request runner.
- State refs, all `undefined` until the first answer lands:
  - `sales`: headline totals, the previous period's totals, and the buckets over time.
  - `products`: top products.
  - `categories`: net sales per category.
  - `paymentMix`: payment method and provider mix.
  - `operations`: cancellation, return and refund rates.
  - `customers`: new versus returning customers.
  - `pipeline`: transfers awaiting money and paid orders not yet shipped.
  - `productSeries`: one product's units over time.
  - `limits`: the period ceilings the API reports on each period answer.
- `loadDashboard(period)`: takes a `StatsPeriodChoice` and fires the seven reads together inside `fetchAny`, using `Promise.all`. Sales also receives `interval`. Products also receives `limit: TOP_PRODUCTS` (10). It rejects with the first failure, and blocks that already answered keep their new values.
- `loadProductSales(productId, period)`: loads one product's series via `getProductSalesSeries`, stores it in `productSeries` and resolves with it.
- `takeLimits`: internal helper that copies `response.limits` into `limits` and returns the response.
- `TOP_PRODUCTS`: constant for the size of the top-products block.

## Relationships
- Imports the `StatsPeriodChoice` type from `./domain` (`src/modules/stats/domain/index.ts`, with period logic in `src/modules/stats/domain/period.ts`). Its `from`, `to` and `interval` fields supply the request parameters.
- Calls the eight stats endpoints from `@api` and types the results with `@types`.
- The module's views, `src/modules/stats/views/StatsDashboard.vue` and `src/modules/stats/views/StatsProductSales.vue`, read this store's state and call its loaders.
- `src/modules/stats/tests/store.spec.ts` and `src/modules/stats/tests/views.spec.ts` test the store directly and through the views.
- `src/modules/stats/index.ts` is the module entry that sits alongside it in the graph.

## Notes
- `pipeline` is a snapshot of "now". Its request takes no period, and its response is not passed through `takeLimits`, so it doesn't update `limits`.
- Every other block updates `limits` from its response, including `productSeries`.
- `useResetOnViewerChange` (from `@/infrastructure/utils`) clears all nine refs, so the next viewer's dashboard starts empty.
- `loadDashboard` resolves to `undefined`.
- The JSDoc on `loadProductSales` omits the `productId` param.
