---
source: src/modules/products/views/ProductTarget.vue
source_sha256: 92d2e52aea2aed25da29bf1cee20c399c5c96016cbb7252885a8092b1d0e0113
context_sha256: 426f7931a644e50720d3fb9a5d574f448be15fed08fc43819f2c2551ad80b17f
generated_at: 2026-12-14T12:33:06.979721+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/products/views/ProductTarget.vue

## Purpose
Public product detail page (component name `ProductTargetPage`). It loads a product by route id, shows hero, stats and detail fields, and hosts the `product-actions` slot where other modules add storefront actions such as add to cart or wishlist.

## Key elements
- **`id` prop**: optional route-provided product id.
- **`watchProduct(() => id, { staleTime: 0, onError: onMissingRecord })`**: selects and refetches the product when the route id or the locale changes. Every open refetches (stale-while-revalidate). A 404 or 403 goes to the Error page through `useMissingRecord`.
- **`currentProduct`**: the store's reactive current record, which drives the whole template.
- **`heroTitle`, `heroDescription`, `productStatus`**: computed display values. The title falls back to the route id, then to a generic page title.
- **`availabilityWatchers`** (`useSlot('availability-watch')`) with **`watchedIds`**: the template renders each contributed component with `:product-ids`, `:stale-time="0"` and `with-stock-count`. These components do the availability read.
- **`productActions`** (`useSlot('product-actions')`): each contributed component is rendered with the `product`. When the visitor is not signed in (`isAuth` false), a "login to buy" message is shown.
- **`stockLabel`**: computed stat text built from `availabilityOf`, `stockCountOf` and `shelfStateOf`. It maps shelf states to localized strings:
  - `off-sale`
  - `preorder`, shown with a date
  - `backorder`, dated if `restockDate` is set, otherwise "undated" with `backorderPromiseDays`
  - `out-of-stock`
  - `preorders-full`
  - `low-stock`
  - in-stock, with the shelf count appended only if the caller can read it
- **`asideFields`**: created/updated rows for the aside card, typed `DetailFieldRow[]`.
- **`historyTo`** (`useHistoryLink`): link to the audit log filtered on the product.
- **Template**: `ItemDetailLayout` with `ItemDetailHero`, `CardMaterialStat` stats (price, stock, active, created), an actions card, and a `CardDetail` of `ItemDetailField` rows (id, title, price, active chip, purchasable, and more). The stock and purchasable elements carry `data-test` hooks (`product-stock`, `product-purchasable`).

## Relationships
- `src/modules/products/store.ts` (`useProductsStore`): supplies `watchProduct` and `currentProduct`.
- `src/modules/products/domain/shelf-state.ts`: holds the shelf-state logic. This view reaches `shelfStateOf` through the `../domain` import and uses it to compute the shelf state that `stockLabel` maps to text.
- `src/modules/products/availability.ts`: this view imports `availabilityOf` and `stockCountOf` from it to read the availability and stock count held for the product.
- `src/modules/products/tests/product-fresh-stock.spec.ts` and `src/modules/products/tests/product-view.spec.ts` cover this view.
- `@/modules/shop` (`backorderPromiseDays`): the fallback ship-by days for undated backorders.

## Notes
- `products` cannot depend on `inventory`, so the availability read is injected through the `availability-watch` slot. The stock signal is a separate request (`GET /products/{id}/availability`), not part of the product fetch.
- The shelf count appears only for stock readers, so other visitors see the signal alone.
- The file has two `<script>` blocks. The plain one only sets the component `name`, because `<script setup>` cannot declare one.
- `shelfStateOf` returns `undefined` when availability has not been read yet. The stat then shows the empty-value glyph instead of a guess.
