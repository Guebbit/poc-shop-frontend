---
source: src/modules/products/module.ts
source_sha256: d25f8b7420b92021333ad6fc4faa59012e63620a60df4b5ab29ad2f92166022c
context_sha256: 9383cdfbadbe8455854d1f7349cb57c527bc0bc6458d05e830bdcaaddce5cfff
generated_at: 2026-12-19T11:39:23.015103+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/products/module.ts

## Purpose
Module manifest for the `products` domain (the product catalogue: public list and detail, plus admin create and edit). It registers the module's routes, navigation entry, audit/event targets, response schemas and locale loaders with the app's module registry. It also declares three slot names owned by this module. The subdomain is `core`.

## Key elements
- **Default export** (`satisfies AppModule`): the manifest object, with these fields:
  - `name: 'products'` and `loadingKeys: ['products']`.
  - `routes`: imported from `./routes`.
  - `navigation`: one `main`-section entry, `ProductsList`, with order 60, the `Package` icon, label key `navigation.label-products-list` and `plural: 2`.
  - `auditTargets` / `eventTargets`: map `product` to the `ProductTarget` route (the staff page of a product). `'product.deleted'` is `false`, because a deleted product has no page.
  - `responseSchemas`: lazy import of `productsResponseSchemas` from `./response-schemas`.
  - `locales`: lazy-loaded `en` and `it` JSON dictionaries, wrapped with `dictionary` from `@/kernel/registry`.
  - `devBlocks`: a "Catalogue" block linking to `docs/modules/products.md`. It is only set when `import.meta.env.DEV` is true, and is `undefined` otherwise, so none of its text reaches a production build.
- **`declare module '@/kernel/slots'` augmentation** of `SlotNames`, adding three slots:
  - `product-actions`: the storefront buttons on the product page; receives `{ product }`.
  - `product-create-extras`: extra content beside the create form's fields; receives `{ registerAfterCreate }`, a function that takes a step to run with the new product's id. `inventory` uses it for its opening-stock field.
  - `availability-watch`: rendered by product views that show stock (list, page). It receives `{ productIds, staleTime, withStockCount }` and renders nothing. The value comes back through state that `products` publishes (`<module>/availability.ts`).

## Relationships
- **`src/modules/products/routes.ts`**: supplies the `routes` field.
- **`cart` and `wishlist`** (`src/modules/cart/module.ts`, `src/modules/wishlist/module.ts`): each puts its button into the `product-actions` slot from its own manifest. They read the catalogue through this module's barrel (`useProductLines`), so their dependency arrows point at `products` and none point out of it.
- **`inventory`** (`src/modules/inventory/module.ts`): owns the stock read. It contributes its opening-stock field to `product-create-extras` and supplies the `availability-watch` slot. `products` cannot depend on it, which is why a slot is used instead of an import.
- **`delivery`** (`src/modules/delivery/module.ts`): the one outward call. The edit form asks it how many paid orders a later release date would tell, and saves without that answer if the call fails.
- **`stock-alerts`** (`src/modules/stock-alerts/module.ts`): the dev block mentions a notify-me button on the product page. This file doesn't show how it is wired.
- **`src/modules/products/tests/record-targets.spec.ts`**: a spec in the module's tests folder. The manifest's audit/event target mappings are the likely subject, but the file doesn't show that.
- **`shop`, `locales`** (`src/modules/shop/module.ts`, `src/modules/locales/module.ts`): neighbors in the graph. Nothing in this file shows a direct interaction.
- **`scripts/audit/spec-gaps/SKILL.md`**: an audit script doc. Nothing in this file shows a direct interaction.

## Notes
- Slot names are declared here rather than in the kernel, so deleting this module's folder removes them too. Declaration merging only works against the exact `SlotNames` interface, which belongs to `@/kernel/slots`.
- The doc comment states that the client owns the browsing experience and the server owns prices.
- The context map is in `docs/modules/products.md` § "Its neighbourhood".
