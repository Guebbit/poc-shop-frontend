---
source: src/modules/inventory/module.ts
source_sha256: 3f64c86ede1fd3796ca0e3e4e6c095c04e1e389ad096c4e9bdbab6fca295d9f4
context_sha256: d6f85a244a3304110aeb2fb6b271b99700541ad45cda0cf4517fc6586d001a57
generated_at: 2026-12-14T11:16:58.252534+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/inventory/module.ts

## Purpose
Module manifest for the inventory domain. It is the default export, typed with `satisfies AppModule`, and registers the domain with the kernel registry. It bundles routes, navigation entries, onboarding tours, response-schema validation, locale loaders and component slot contributions. The module covers the admin-side stock ledger and the preorder board.

## Key elements
- **Default export (`AppModule` object)**
  - `name: 'inventory'` and `loadingKeys: ['inventory']`.
  - `routes` is imported from `./routes`.
- **`navigation`** has two admin entries:
  - `InventoryLedger` (order 47, `Warehouse` icon) has a badge from `useWorkCount('inventory')`.
  - `PreordersBoard` (order 58, `CalendarClock` icon, group `navigation.group-sales`) has a badge from `useWorkCount('salesPreorders')`.
- **`tourDefinitions` / `tours`**: a `stock-board` tour at version 1 with three steps, `forms` (order 10), `board` (20) and `ledger` (30). Each step targets `stock-forms`, `stock-board` or `stock-ledger` and uses `inventory-tour.*` i18n keys.
- **`responseSchemas`**: lazily imports `inventoryResponseSchemas` from `./response-schemas`.
- **`locales`**: lazy `en` and `it` JSON loaders, wrapped with `dictionary` from `@/kernel/registry`.
- **`slots`**: lazy components (`defineAsyncComponent`) injected into other modules' extension points:
  - `product-create-extras`: `OpeningStockField.vue`.
  - `availability-watch`: `AvailabilityWatcher.vue`.
  - `terms-sections`: `InventoryTermsItem.vue`.
- **`devBlocks`**: a "Stock" block that points to `docs/modules/inventory.md`. It is only set when `import.meta.env.DEV` is true, and is `undefined` otherwise.

## Relationships
- **`./routes`**: supplies the `routes` array. The navigation entries use the route names `InventoryLedger` and `PreordersBoard`, which are also used in `devBlocks`.
- **`src/modules/delivery/module.ts`**: the doc comment says the preorder board mounts `delivery`'s second tab.
- **`src/modules/products/module.ts`**: inventory contributes the `product-create-extras` and `availability-watch` slot components to the product views. A dev block links to `products`' `ProductsList` route (`routeOf: 'products'`). The comments say `products` never imports the opening-stock field.
- **`src/modules/orders/module.ts`**: no interaction is visible in this file. The `salesPreorders` work count behind the preorder badge is described as late fulfillment orders.
- **`@/kernel`**: uses `dictionary` from the registry and `useWorkCount` from `work-counts`.

## Notes
- The doc comment says deleting this module removes the boards and the ledger, but shelf counts stay correct. It describes inventory as a ledger that explains stock without owning it. Its subdomain is `supporting`.
- Dev-block text is guarded by `import.meta.env.DEV`. Vite folds this to false in a build, so none of that text reaches production.
- Contributions that add UI to other modules (the slots) and the schemas and locales are all lazy, so they load on demand.
