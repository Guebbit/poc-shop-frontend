---
source: src/modules/stock-alerts/module.ts
source_sha256: 73c2de84930c3ca7df64ace0b43a117ce70edcef911ae3169cf697621ea232c3
context_sha256: ebdfc7d3327db24169eafa3e9255dde9dea5b205ced1d7eeba534de71dc95b5d
generated_at: 2026-12-14T12:56:12.022037+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/stock-alerts/module.ts

## Purpose
Manifest for the `stock-alerts` module (subdomain `supporting`). It covers back-in-stock requests: the "Notify me" button a shopper uses where a product cannot be ordered, and the list of their open requests in the account. The module is self-contained. The button is contributed to the `products` module through a slot, so `products` never imports it, and deleting the folder removes a convenience rather than a capability.

## Key elements
- **Default export**: an object that `satisfies AppModule` (type from `@/kernel/registry`) and declares everything the module registers:
  - `name`: `'stock-alerts'`.
  - `loadingKeys`: `['stock-alerts']`.
  - `routes`: imported from `./routes`.
  - `eventTargets`: `{ stock_alert: 'UserTarget' }`. A stock alert belongs to the shopper, so a parked one opens the account's page.
  - `navigation`: one account-section entry, `StockAlerts`. It uses the label key `navigation.label-stock-alerts`, `plural: 1`, `order: 76` and the `Bell` icon from `lucide-vue-next`.
  - `responseSchemas`: lazily imports `stockAlertsResponseSchemas` from `./response-schemas`.
  - `locales`: lazy `en` and `it` JSON dictionaries, wrapped with `dictionary`.
  - `slots['product-actions']`: an async component, `src/modules/stock-alerts/components/NotifyMeButton.vue`, loaded with `defineAsyncComponent`.
  - `devBlocks`: development-only documentation blocks titled "Notify me". They link to `docs/modules/stock-alerts.md` and list two lines. The first points at the `ProductsList` route (`routeOf: 'products'`) and the second at the `StockAlerts` route.

## Relationships
- **`src/modules/products/module.ts`**: the `product-actions` slot belongs to the product page and card. This manifest contributes the button to it. The `devBlocks` line also refers to `products` through `routeOf: 'products'` and the `ProductsList` route.
- **`src/modules/stock-alerts/routes.ts`**: the default export is used as the module's `routes`. The `StockAlerts` navigation entry and the `devBlocks` route name refer to the `StockAlerts` route.
- **`src/modules/stock-alerts/tests/record-targets.spec.ts`**: a neighbour in the dependency graph. This manifest's `eventTargets` mapping is the kind of thing it would cover, but the spec's contents are not visible here.

## Notes
- `devBlocks` is gated by `import.meta.env.DEV`. Vite folds this to `false` in a build, so the text does not reach production.
- The button component, response schemas and locales are all lazy imports, so they stay out of the eager entry chunk.
- The file's own comment points to `docs/modules/stock-alerts.md` § "Its neighbourhood" for the context map.
