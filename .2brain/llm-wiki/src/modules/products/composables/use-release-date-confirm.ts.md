---
source: src/modules/products/composables/use-release-date-confirm.ts
source_sha256: 3393fa93c69aa9af1d575ec66fe7005946e41281ff6a2f0f059cf0c5b9fb0811
context_sha256: cb30616632869332e5bab869c229f9ea3102317473eba9ca8f2948140b4d2306
generated_at: 2026-12-14T12:19:34.074798+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/products/composables/use-release-date-confirm.ts

## Purpose
A composable for the product form's pre-save check when a release date (preorder) or restock date (backorder) has changed. It asks the backend how many orders the move would email, and if any would be, it shows a confirm dialog with that count. It only informs the user and never blocks a save on its own.

## Key elements
- **`useReleaseDateConfirm(heldDate, kind = 'release')`**: the exported composable.
  - `heldDate` is a getter for the date the product currently holds (the loaded record's).
  - `kind` is `'release'` or `'restock'`.
  - It returns `{ confirmReleaseDateMove }`.
- **`confirmReleaseDateMove(productId, current?)`**: returns `Promise<boolean>`, which resolves to whether to go on and save.
  - It resolves `true` right away if the date is unchanged (per `isReleaseDateChanged`) or if `session.can('display', 'Order')` is false.
  - Otherwise it calls `previewReleaseDateImpact({ productId, releaseDate })` for `release`, or `previewRestockDateImpact({ productId, restockDate })` for `restock`.
  - If `notify === 0` it resolves `true`. Otherwise it resolves with the result of `dialog.confirm`, using a warning color, a submit-labelled confirm button and a "back" cancel button.
  - Any error resolves `true`.
- **`messageOf`** (internal): builds the dialog message with `t('product-edit-page.impact-notify', { count: notify }, notify)`, so the count is also the plural selector.
- **`ReleaseDateImpact`** (internal interface): `{ notify: number }`, the number of orders that would get an email and may cancel.

## Relationships
- **`src/modules/products/release-date.ts`**: supplies `isReleaseDateChanged`, which decides whether a preview is needed at all.
- **`src/modules/products/views/ProductEdit.vue`**: the product edit form, which uses this composable before saving. This is inferred from the neighbor list and the `product-edit-page.*` i18n keys. The consuming code is not shown here.
- **`src/modules/products/tests/use-release-date-confirm.spec.ts`**: the spec for this composable.
- **`src/modules/products/index.ts`**: a graph neighbor of the products module. The file shows no direct interaction with it.
- External to the neighbor list, the file also imports `previewReleaseDateImpact` and `previewRestockDateImpact` from `@api` (called directly, since `delivery` is a sibling module and the generated client is infrastructure), the session store (permission gate), the dialog store (confirm), and `vue-i18n` (texts). The endpoints are `GET /delivery/fulfillment-orders/release-date-impact` and `restock-date-impact`.

## Notes
- The check is deliberately best-effort. A 404 (module off), a server error or a dropped connection all resolve `true`, so the save is never blocked.
- Visitors without `display` permission on `Order` skip the preview. Otherwise the call would be refused and logged as a forbidden call on every save.
- A cleared date (empty or null) is sent as `undefined`, because the contract reads an absent date as cleared.
- `current` is expected to be a `YYYY-MM-DD` string from the date input.
