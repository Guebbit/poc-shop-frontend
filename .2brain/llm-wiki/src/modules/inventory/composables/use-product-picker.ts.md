---
source: src/modules/inventory/composables/use-product-picker.ts
source_sha256: b5240d251173a480f45d95e5f66fac1b6e49d96a4b77812992121a1251126646
context_sha256: e366729e0d0e314d3f2a8b0ef91ad8d97df1c2bfb3da7019f0f9fbd87508b666
generated_at: 2026-12-14T11:15:51.977878+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/inventory/composables/use-product-picker.ts

## Purpose
Provides search-as-you-type product options for inventory pickers (`StockMovementForm`, `MovementLedger`). It queries `POST /products/search` through `searchProducts` instead of the products store's unpaged `listProducts()` cache, which only holds the first page, so products beyond roughly the first ten were unreachable from a `v-select`.

## Key elements
- **`ProductPickerOption`**: the `{ value: string; title: string }` shape of one `v-autocomplete` item. `value` is the product id and `title` is the readable name.
- **`useProductPicker()`**: composable that returns `{ query, options, pin }`.
  - `query`: a ref to bind to `v-autocomplete`'s `search`. A `watch` on it with `immediate: true` runs a search at creation and on every change, through a debounced `runSearch`.
  - `options`: a computed list of `ProductPickerOption`. It is the current results page, with the pinned product prepended when the results don't already contain it.
  - `pin(id)`: keeps an already-selected product displayable. If `id` is falsy or already in the results, it clears the pin. If that id is already pinned, it does nothing. Otherwise it fetches the product with `searchProducts({ id: [id], pageSize: 1 })` and stores it.
- **`useProductPickerPin(getSelected, pin)`**: helper that calls `watch(getSelected, pin, { immediate: true })`. It keeps the pin in step with a bound `v-model` without a manual `watch` at each call site.
- **Constants** (module-private): `PAGE_SIZE = 20` and `DEBOUNCE_MS = 300`.

## Relationships
- Used by `src/modules/inventory/components/StockMovementForm.vue` and `src/modules/inventory/components/MovementLedger.vue`, the two pickers named in the module doc.
- Calls `searchProducts` from `@api` and uses the `Product` type from `@types`.
- `src/modules/inventory/index.ts` is a graph neighbor. The file doesn't show how it is exported there.
- `src/modules/inventory/tests/use-product-picker.spec.ts` covers it.
- The `pin` docs cite `StockBoard`'s history button as a source of ids that don't come from typing.

## Notes
- The search is debounced with lodash `debounce` (300 ms). It sends `text: undefined` when the query is empty.
- Search and pin failures are swallowed with `.catch(() => undefined)`. A failed search leaves the previous page showing. A pinned product that no longer exists stays unresolved.
- `pin` is not debounced. Its check against `results` uses the current page only, so the pin can later be cleared or re-fetched as the results change.
- Callers should pass whatever the `v-model` holds, `undefined` included, so the pin gets cleared.
