---
source: src/modules/delivery/module.ts
source_sha256: 84a7690de4e8ce697cb60876541ced878f2ada57c290c78e3f908a47d41cdae7
context_sha256: 825ea35b15e31e3421e3708e747f400289a56d98da52341adfc38fbc6443143e
generated_at: 2026-12-14T11:10:43.726112+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/delivery/module.ts

## Purpose
App-module manifest for the `delivery` module (shipping methods and shipments). It is a plain object satisfying `AppModule` that registers response schemas, locale loaders, a terms-page slot component, and dev-only doc blocks. The module has no routes: its UI is components mounted by other modules.

## Key elements
- **Default export** (`satisfies AppModule`): the manifest, with `name: 'delivery'`.
- **`routes: []`**: no pages and no navigation.
- **`loadingKeys: ['delivery']`**: loading key for this module.
- **`responseSchemas`**: lazy import of `deliveryResponseSchemas` from `./response-schemas`.
- **`locales`**: lazy `en` and `it` JSON dictionaries from `./locales/`, wrapped with `dictionary` from `@/kernel/registry`.
- **`slots['terms-sections']`**: async component `src/modules/delivery/components/DeliveryTermsItem.vue`, which adds delivery text to the terms page.
- **`devBlocks`**: a "Shipping" block with three lines, each linking to a route in another module. It is defined only when `import.meta.env.DEV` is true and is `undefined` otherwise.

## Relationships
- **cart**: the shipping-method selector is mounted by the cart through this module's barrel (cart → delivery). The dev line "Choose a shipping method at checkout" points to the `Cart` route of `cart`.
- **orders**: the parcel panel is mounted by the order view through the barrel (orders → delivery). The dev line about fulfillment orders and shipments points to the `OrdersList` route of `orders`.
- **inventory**: the dev line about the fulfillment tab of the staff preorder board points to the `PreordersBoard` route of `inventory`.
- **products**, **shop**: the file shows no direct interaction with these.
- It imports `dictionary` and the `AppModule` type from `@/kernel/registry`.

## Notes
- Deleting the module removes the selector and panels. Checkouts then stop carrying shipping.
- The `devBlocks` text is tree-shaken from production builds, because Vite folds `import.meta.env.DEV` to false.
- Further context is in `docs/modules/delivery.md`, section "Its neighbourhood".
