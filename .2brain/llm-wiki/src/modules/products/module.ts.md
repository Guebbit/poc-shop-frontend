---
source: src/modules/products/module.ts
source_sha256: d25f8b7420b92021333ad6fc4faa59012e63620a60df4b5ab29ad2f92166022c
context_sha256: b55d0663507be011de8038294c5b88c5baf340c3283844d4ddd93bc68e200868
generated_at: 2026-12-14T12:20:53.139427+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/products/module.ts

## Purpose
Module manifest for the `products` domain (the product catalogue: public list and detail, plus admin create and edit). It registers the module's routes, navigation entry, audit/event targets, response schemas and locale loaders with the app's module registry. It also declares the slot names the product views own. Subdomain: `core`.

## Key elements
- **Default export** (`satisfies AppModule`): the manifest object.
  - `name: 'products'` and `loadingKeys: ['products']`.
  - `routes`: imported from `./routes`.
  - `navigation`: one `main`-section entry, `ProductsList`, with label key `navigation.label-products-list`, `plural: 2`, `order: 60` and the `Package` icon.
  - `auditTargets: { product: 'ProductTarget' }` and `eventTargets: { product: 'ProductTarget', 'product.deleted': false }`. These point the audit log and the bell at the staff page of a product. A deleted product has no page, so `product.deleted` is `false`.
  - `responseSchemas`: lazy import of `productsResponseSchemas` from `./response-schemas`.
  - `locales`: lazy `en` and `it` JSON dictionaries, wrapped with `dictionary`.
  - `devBlocks`: development-only "Catalogue" block with links to `docs/modules/products.md`. It is `undefined` in production builds.
- **`declare module '@/kernel/slots'` augmentation of `SlotNames`**: adds three slots.
  - `product-actions`: the storefront buttons on the product page. Receives `{ product }`.
  - `product-create-extras`: extra content beside the create form fields. Receives `{ registerAfterCreate }`, a function that takes a step to run with the new product's id.
  - `availability-watch`: rendered by product views that show stock. Receives `{ productIds, staleTime, withStockCount }` and renders nothing.

## Relationships
- **`src/modules/products/routes.ts`**: supplies the `routes` value.
- **`src/modules/cart/module.ts` and `src/modules/wishlist/module.ts`**: each contributes its button to the `product-actions` slot from its own manifest. They also read the catalogue through this module's barrel (`useProductLines`). Dependencies point into `products`, not out of it.
- **`src/modules/inventory/module.ts`**: fills `product-create-extras` with its opening-stock field, since stock is not a product field. It owns the stock read and fills `availability-watch`. The result returns through state that `products` publishes.
- **`src/modules/delivery/module.ts`**: the one outward call. The edit form asks it how many paid orders a later release date would affect. It saves without that answer if the call fails.
- **`src/modules/stock-alerts/module.ts`**: the dev block mentions a notify-me button on the product page. The file itself does not show how it is wired.
- **`src/modules/products/tests/record-targets.spec.ts`**: a test for the audit and event target records. This file does not show its contents.
- **`src/modules/shop/module.ts`, `src/modules/locales/module.ts`**: no direct interaction is visible in this file.

## Notes
- Slot names are declared here, not in the kernel, so deleting this folder removes them too.
- The `SlotNames` augmentation is keyed on the augmented module (`@/kernel/slots`) and its exact interface, because declaration merging only works against that.
- `devBlocks` is gated on `import.meta.env.DEV`, which Vite folds to `false` in a build, so no dev text reaches production.
- `products` cannot depend on `inventory`. That is why availability is a slot and not an import.
- Per the doc comment, the client owns the browsing experience and the server owns prices.
- The context map is in `docs/modules/products.md` § "Its neighbourhood".
