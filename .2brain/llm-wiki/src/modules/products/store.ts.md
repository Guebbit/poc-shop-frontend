---
source: src/modules/products/store.ts
source_sha256: 3e7759b262cd6fe4ba8c9c65fa7742299c3c8a2e3129b84402367e7ec0f0cc72
context_sha256: ee6be5d000c6e41cc32bc3af5f9996c9e58d0a299da19d4847a5f6082ffa8a0c
generated_at: 2026-12-14T12:21:58.622978+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/products/store.ts

## Purpose
Pinia store (`useProductsStore`) for the products domain. It declares the product CRUD and search endpoints once and passes them to `useStructureCrudApi` from `@guebbit/vue-toolkit`. The toolkit derives the dictionary, filters, pagination, caching, optimistic updates and rollback from them. The file also holds product-specific helpers: multipart upload handling, a cache-invalidation export, and batched id lookups.

## Key elements
- **`useProductsStore`**: the Pinia store. It exposes the toolkit-derived state and actions under product-specific names:
  - Data: `products`, `productsList`, `currentProduct`, `selectedProductId`, `filters`, `loading`, `isLoading`, `pageCurrent`, `pageSize`, `pageTotal`, `pageItemList`.
  - Record mutators: `addProduct`, `dropProduct`.
  - Fetch actions: `fetchProducts`, `fetchPaginationProducts`, `watchSearchProducts`, `fetchProduct`, `watchProduct`, `fetchAny`, `fetchMultiple`.
  - Write actions: `createProduct`, `updateProduct`, `deleteProduct`, `deleteTarget`.
  - The file's opening docs say it also adds a hard-delete action and a facets read. That code is past the visible part of the file.
- **Endpoint config passed to `useStructureCrudApi`**:
  - `list` calls `listProducts`.
  - `search` calls `searchProducts`.
  - `get` calls `getProductById`.
  - `create` and `update` choose between JSON and multipart endpoints.
- **`CreateProductData` / `UpdateProductData`** (exported types): the JSON write body plus an optional `imageUpload: Blob`. `translations` stays an object in these types.
- **`invalidateProductsCache()`** (exported): calls `queryClient.invalidateQueries` with the key prefix `['products']`. This marks every list, page, search and record stale and refetches what is on screen. The call is fire-and-forget.
- **`ProductsFilters`** (internal type): `SearchProductsRequest` without pagination, `id` and `sort`. `id` is a single string and `sort` is a CSV string.
- **`idBatches` / `searchBatch`** (internal): split ids into slices of at most `SEARCH_ID_BATCH` (100, the contract's cap on `id`). Each slice is loaded with one `searchProducts` call.
- **`configuredFallbackLocale` / `fallbackOnlyManifest`** (internal): build a single-tab `Language` manifest for `TranslationTabs`. They read `APP_FALLBACK_LOCALE` from runtime config, then `VITE_APP_FALLBACK_LOCALE`, then `'en'`. The manifest is used when `GET /locales` is unavailable.
- **`TRANSLATION_LOCALES_KEY`**: the cache key `['translation-locales']` for the locale manifest the product forms read. The comment says `isLoading` matches on it.

## Relationships
- **API and types**: it imports the endpoint functions from `@api` and the types from `@types`. This includes `searchProducts`, `getProductById`, the create/update variants (JSON and multipart), `deleteProductById`, `hardDeleteProductById`, `restoreProductById`, `getCatalogFacets` and `listLocales`.
- **Infrastructure**:
  - `queryClient`: used for cache invalidation.
  - `useSessionStore`: imported.
  - `omitNulls` and `uploadThenClear` (forms utilities): imported. `uploadThenClear` is used in `update`.
  - `boundOf` (money utilities) and `sortTokensOf` (sort utilities): used by `search` to convert price filters and the sort CSV.
  - `getCurrentLocale` from `@/i18n`: used by `search`.
  - `runtimeValue`: used for the fallback locale.
- **Neighbors**: the neighbor files are not shown, so the exact calls into the store are not visible here. Their names suggest the following:
  - `src/modules/products/index.ts` is the barrel. The comment on `invalidateProductsCache` says it is exported through the barrel.
  - `src/modules/products/views/ProductsList.vue`, `src/modules/products/views/ProductCreate.vue`, `src/modules/products/views/ProductEdit.vue` and `src/modules/products/views/ProductTarget.vue` are the views.
  - `src/modules/products/composables/use-product-lines.ts` is a composable.
  - `src/modules/products/tests/store.spec.ts`, `src/modules/products/tests/products-store.ts` and the other specs in `src/modules/products/tests/` are the tests.

## Notes
- `search` wraps the single-string `filters.id` into the array `SearchProductsRequest.id` requires. `sort` is converted from CSV to the contract's token list with `sortTokensOf`.
- `active` in search is admin-only. The comment says the public storefront search forces `active: true` at the API whatever this sends.
- `create` uses the multipart endpoint only when `imageUpload` is present. Otherwise it uses the JSON endpoint. `translations` is JSON-stringified only on the multipart branch.
- `update` with an image goes through `uploadThenClear`. A multipart part cannot carry `null`, so clears are sent afterwards as a JSON PATCH.
- On the multipart update, the `translations` key is left out when it is `undefined`. Omitting it means every locale is left alone, which differs from sending an empty map. It also avoids serializing `undefined` as the string `"undefined"`.
- `invalidateProductsCache` matches by key prefix, so cached copies keep rendering while the refetch runs.
