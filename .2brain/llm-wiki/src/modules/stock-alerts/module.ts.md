---
source: src/modules/stock-alerts/module.ts
source_sha256: 73c2de84930c3ca7df64ace0b43a117ce70edcef911ae3169cf697621ea232c3
context_sha256: 54b461372b3f4a87d7223e7b7d9aeb4b3f0260851da868d773231c85ed5a3cd0
generated_at: 2026-12-19T11:48:10.644948+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/stock-alerts/module.ts

## Purpose
Manifest for the `stock-alerts` module, which handles back-in-stock ("Notify me") requests. A shopper can ask to be notified when a product that cannot currently be ordered becomes available, and can see their open requests in the account area. The module plugs into the app through the kernel registry, so the `products` module never imports its button. The comment says that deleting the folder "costs a convenience, not a capability". Its subdomain is `supporting`.

## Key elements
- **Default export** is an object that `satisfies AppModule` (type imported from `@/kernel/registry`). It declares the whole module:
  - `name: 'stock-alerts'` and `loadingKeys: ['stock-alerts']`.
  - `routes` come from `./routes`.
  - `eventTargets: { stock_alert: 'UserTarget' }` means a parked stock alert opens the account's page, because the alert belongs to the shopper.
  - `navigation` has one entry: `StockAlerts`, labelled `navigation.label-stock-alerts`, with `plural: 1`, `order: 76`, `section: 'account'` and the lucide `Bell` icon.
  - `responseSchemas` lazily imports `stockAlertsResponseSchemas` from `./response-schemas`.
  - `locales` lazily loads `en` and `it` JSON dictionaries, wrapped with `dictionary`.
  - `slots['product-actions']` contributes `src/modules/stock-alerts/components/NotifyMeButton.vue` through `defineAsyncComponent`. The button shows on the product page and the product card, and it is lazy so it stays out of the eager entry chunk.
  - `devBlocks` is a development-only block titled "Notify me". It links to `docs/modules/stock-alerts.md` and lists two lines: the button, which points to the `ProductsList` route owned by `products` (`routeOf: 'products'`), and "My open requests", which points to the `StockAlerts` route. Outside `import.meta.env.DEV` it is `undefined`.

## Relationships
- **`src/modules/stock-alerts/routes.ts`**: supplies the `routes` array. The `StockAlerts` route name used in `navigation` and `devBlocks` has to match a route defined there.
- **`src/modules/products/module.ts`**: `products` is the host of the `product-actions` slot, and this module adds its button to that slot. The dev block also references the `ProductsList` route through `routeOf: 'products'`. `products` does not import anything from this module.
- **`src/modules/stock-alerts/tests/record-targets.spec.ts`**: a spec in this module's `tests/` folder. Given the filename, it most likely covers the record-target mapping (`eventTargets`), but the manifest doesn't show this.
- **`scripts/audit/spec-gaps/SKILL.md`**: an audit skill document that is linked to this file in the dependency graph. The manifest itself doesn't use it.

## Notes
- The `devBlocks` text is gated by `import.meta.env.DEV`. Vite folds this to `false` in a production build, so none of it reaches production.
- Response schemas, locales and the button are all loaded lazily to keep the entry chunk small.
- The context map for this module is `docs/modules/stock-alerts.md`, in the section "Its neighbourhood".
