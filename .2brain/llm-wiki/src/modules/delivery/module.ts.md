---
source: src/modules/delivery/module.ts
source_sha256: 84a7690de4e8ce697cb60876541ced878f2ada57c290c78e3f908a47d41cdae7
context_sha256: 4019d13ae5830997453c8b3e3a871a6ff5ce1984245e995fcfaa38bc8f19427c
generated_at: 2026-12-19T11:24:47.799197+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/delivery/module.ts

## Purpose
App-module manifest for the `delivery` module (shipping methods and shipments). It is a plain object that satisfies `AppModule`. It registers response schemas, locale loaders, a terms-page slot item and dev-only doc blocks. It has no routes and no navigation: delivery is components and a store, and other modules mount them.

## Key elements
- **Default export**: object `satisfies AppModule`, with `name: 'delivery'`.
- **`routes: []`**: delivery has no pages. The selector lives on the cart and the parcel panel on the order.
- **`loadingKeys: ['delivery']`**: loading-state key for this module.
- **`responseSchemas`**: lazily imports `./response-schemas` and returns `deliveryResponseSchemas`.
- **`locales`**: lazy `en` and `it` JSON dictionaries from `./locales/`, wrapped with `dictionary` from `@/kernel/registry`.
- **`slots['terms-sections']`**: async component `src/modules/delivery/components/DeliveryTermsItem.vue`. It supplies what delivery needs written on the terms page.
- **`devBlocks`**: set only when `import.meta.env.DEV` is true, otherwise `undefined`. Vite folds the flag to false in a build, so none of this text reaches production. It has a "Shipping" block linking to `docs/modules/delivery.md`, with three lines that point at routes:
  - `Cart` (owned by cart)
  - `OrdersList` (owned by orders)
  - `PreordersBoard` (owned by inventory)

## Relationships
- **cart** (`src/modules/cart/module.ts`): mounts the shipping-method selector through delivery's barrel (cart → delivery). The dev block's `Cart` line routes to it.
- **orders** (`src/modules/orders/module.ts`): mounts the parcel/shipment panel through delivery's barrel (orders → delivery). The dev block's `OrdersList` line routes to it.
- **inventory** (`src/modules/inventory/module.ts`): owns the `PreordersBoard` route used by the dev block's fulfillment-tab line.
- **products** and **shop** (`src/modules/products/module.ts`, `src/modules/shop/module.ts`): no interaction is visible in this file. They are related only through the dependency graph.
- **`scripts/audit/spec-gaps/SKILL.md`**: no interaction is visible in this file.

## Notes
- Deleting this module removes the selector and the panels. Checkouts then stop carrying shipping.
- `routeOf` in each dev-block line names the module that owns the referenced route.
- The file's doc comment points to `docs/modules/delivery.md` § "Its neighbourhood" for the context map.
