---
source: src/modules/products/views/ProductsList.vue
source_sha256: 77325cdb1d0b394022d70a45374ab3d88bae6bd2c7898da07ba100d64742ce0d
context_sha256: c5a7df1b2d252eb20626c256505b8386c0c09103e0b1f84037c2b81c3e9d0af2
generated_at: 2026-12-14T12:33:29.568686+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/products/views/ProductsList.vue

## Purpose
The products list page (component name `ProductsListPage`). It combines a search/filter form, category and tag facet chips, and a paginated result. Shoppers see a storefront grid of `ProductCard`s. Staff see a data table with row actions (edit, soft delete or restore, hard delete). The split depends on what the viewer is allowed to do, not on whether they are signed in. Sorting happens on the server through `filters.sort`.

## Key elements
- **Two script blocks.** A plain `<script>` sets the component `name`. `<script setup>` holds the logic.
- **`isStaff`** is true when the session can `create`, `update` or `delete` a `Product`. Any one permission is enough. It chooses table or grid and decides whether the staff-only filters show.
- **Store wiring.** The page pulls `watchSearchProducts`, `deleteProduct`, `hardDeleteProduct`, `restoreProduct` and `fetchFacets` from `useProductsStore`. It reads reactive state through `storeToRefs`: `filters`, `pageItemList`, `selectedProductId`, `pageCurrent`, `pageTotal`, `pageSize`, `loading` and `facets`.
- **`availabilityWatchers`** comes from `useSlot('availability-watch')`. The `inventory` module contributes it, and it reads stock for the products on the page (`pageProductIds`). It runs on page change and on tab refocus, at most every 30 s.
- **Admin-only filter models.** `activeOptions`/`activeChoice`, `purchasableOptions`/`purchasableChoice` and `deletedOptions`/`deletedChoice` back the select inputs. The "all" row uses `null` because Vuetify treats `undefined` as "use the title". The choice composables map that `null` to no filter in `filters`.
- **`tableHeaders`** are localized `CoreDataTableHeader<Product>` columns: image, id, title, price, active, purchasable, createdAt and actions. `image` and `actions` are `synthetic`.
- **`useListUrlState`** (`sync: syncUrl`) mirrors the filters, page and page size in the URL query. Deep links render filtered and reloads keep the view.
- **`search` / `searchError`** come from `watchSearchProducts({ onError })`. Errors raise toasts through `notifyErrorMessages`.
- **`loadFailed`** is true when the last search failed, nothing is loading and there are no rows. It lets the page show an error state instead of "no products match".
- **`useListSearch`** provides `applySearch` and `handleReset`. Both go back to page 1 and sync the URL.
- **`handleSearch`** wraps `applySearch` and then sends a `products_searched` analytics event (text, page, result count) through `useAnalyticsConsentStore().trackBrowsing`. The store only sends it after the visitor has consented.
- **Sorting.** `sortableKeys` comes from `sortFieldsOf(ProductSortItem)`. `useServerSort` returns `sortBy` for the staff table and `sortChoice` for the shopper select. `sortOptions` offers price and title, ascending and descending, on top of the default newest-first.
- **`handleCategoryChip` / `handleTagChip`** toggle `filters.category` or `filters.tag`, then run `applySearch`.
- **Touch sizing.** `rowActionSize` and `facetChipSize` use `useTouchFriendlySize` and `useTouchChipSize` to enlarge tap targets on touch screens.

## Relationships
- `src/modules/products/store.ts` (`useProductsStore`) supplies filters, pagination state, facets, the search trigger and the delete, restore and hard-delete actions.
- `src/modules/products/enums.ts` supplies `DeletedFilter`, used for the URL param values, and `ProductSortItem`, used to derive the sortable keys.
- `src/modules/products/components/ProductCard.vue` is imported for the shopper grid.
- `src/modules/products/tests/products-list-view.spec.ts` is the spec for this view.
- It also uses shared UI pieces (`DataTable`, `ListPagination`, `PageSizeSelect`, `SortSelect`, `ListSearchActions`, `RowDeletedChip`, `LazyImage`, `InlineErrorAlert`, `ListEmptyState`, `TableLoadingBar`). Other dependencies are the session, analytics-consent and notifications stores and the i18n and router-link helpers.

## Notes
- `products` cannot depend on `inventory`, so availability data arrives through a slot instead of an import.
- Sorting is server-side. Table columns outside `ProductSortItem` stay non-sortable instead of reordering one page.
- The `image` column is `synthetic` on purpose. The cell shows the picture, and a sort over image URLs would be meaningless.
- Sort changes and paging call `applySearch` directly, so they don't send the `products_searched` analytics event. Only the search form submit does.
