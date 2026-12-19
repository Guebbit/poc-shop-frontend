---
source: src/modules/inventory/module.ts
source_sha256: 3f64c86ede1fd3796ca0e3e4e6c095c04e1e389ad096c4e9bdbab6fca295d9f4
context_sha256: fd04a5ef0e6d31d48d04e721eff543e0c5644febb6864468cd55c85e1b4559f2
generated_at: 2026-12-19T11:25:47.777198+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/inventory/module.ts

## Purpose
Module manifest for the `inventory` domain. It default-exports an object that `satisfies AppModule` and registers the module with the kernel's registry. The object bundles the module's routes, admin navigation entries, guided tours, response-schema validation, locale loaders, and component slot contributions. The module is the stock ledger and the admin-side preorder board. A doc comment calls it a ledger that explains stock without owning it.

## Key elements
- **`name: 'inventory'`** and **`loadingKeys: ['inventory']`** identify the module and its loading key.
- **`routes`** are imported from `./routes`.
- **`navigation`** has two admin entries:
  - `InventoryLedger`: order 47, `Warehouse` icon, badge from `useWorkCount('inventory')`. The badge counts levels at or under the low-stock threshold.
  - `PreordersBoard`: order 58, `CalendarClock` icon, group `navigation.group-sales`, badge from `useWorkCount('salesPreorders')`. The badge counts late fulfillment orders.
- **`tourDefinitions` / `tours`** define a `stock-board` tour at version 1. It has three steps, ordered 10, 20 and 30, targeting `stock-forms`, `stock-board` and `stock-ledger`. Their text keys come from `inventory-tour.*`.
- **`responseSchemas`** lazily imports `inventoryResponseSchemas` from `./response-schemas`.
- **`locales`** lazily loads `en` and `it` JSON dictionaries, wrapped with the kernel's `dictionary` helper.
- **`slots`** register lazy components (`defineAsyncComponent`) into three slots:
  - `product-create-extras`: `OpeningStockField.vue`
  - `availability-watch`: `AvailabilityWatcher.vue`
  - `terms-sections`: `InventoryTermsItem.vue`
- **`devBlocks`** is development-only (set only when `import.meta.env.DEV` is true). It holds a "Stock" block pointing to `docs/modules/inventory.md`, with three lines linking to the `InventoryLedger`, `PreordersBoard` and `ProductsList` routes. The `ProductsList` line sets `routeOf: 'products'`.

## Relationships
- **`src/modules/inventory/routes.ts`**: supplies the `routes` array (imported as `./routes`). The navigation entries and dev-block lines use the route names `InventoryLedger` and `PreordersBoard`.
- **`src/modules/delivery/module.ts`**: the doc comment says the preorder board mounts `delivery`'s second tab.
- **`src/modules/products/module.ts`**: inventory contributes the `product-create-extras` and `availability-watch` slots to the product views, and `products` never imports the opening-stock component. The dev block's `ProductsList` line (`routeOf: 'products'`) refers to the products module's route.
- **`src/modules/orders/module.ts`**: the file's own text does not show a direct interaction.
- **`scripts/audit/spec-gaps/SKILL.md`**: the file's own text does not show a direct interaction.
- **`@/kernel/registry` and `@/kernel/work-counts`**: provide the `AppModule` type, the `dictionary` helper and `useWorkCount`.

## Notes
- The `devBlocks` text is dropped from production builds. Vite folds `import.meta.env.DEV` to false, so the value becomes `undefined`.
- The response schemas, locales and slot components are all loaded lazily and are not in the main bundle.
- The doc comment says that deleting this module removes the boards and the ledger behind them. Shelf counts stay correct, but the reasons behind them go unrecorded.
- The doc comment classifies the module's subdomain as `supporting`.
