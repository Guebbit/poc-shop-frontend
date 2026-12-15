---
source: src/ui/composables/use-list-url-state.ts
source_sha256: 13f5b126242d8b364b39f12a2b2bd1ec95d41b2062c26be3db42102e8fd2aece
context_sha256: 6be23e3bfaa666b6f70ec9bb48c88b61ac392eecdf5754e49fcc87bba25ed34b
generated_at: 2026-12-14T13:25:56.818023+00:00
model: claude-code:claude-sonnet-5-5
---

# src/ui/composables/use-list-url-state.ts

## Purpose
A Vue composable that keeps a list page's filters, page number and (optionally) page size in the URL query string, so a filtered view can be bookmarked, reloaded or shared. The store still owns the state. The composable copies the URL into the store's refs once on load, then writes the state back to the URL after each search or page change.

## Key elements
- `useListUrlState(options)` is the main export. It hydrates the refs from `route.query` once, watches `page` and `pageSize` to write them back, and returns `{ sync }`.
- `ListUrlStateOptions<TFilters>` is the options type:
  - `filters`, `page` and optional `pageSize` are the store's refs.
  - `params` declares which filters travel in the URL, and with what kind.
  - `prefix` is optional. When set, query keys become `<prefix>-<name>`, so two lists on one screen don't collide.
- `ListUrlState` is the return type. Its `sync()` writes the current filters, page and page size to the URL. The page calls it after a search it ran itself.
- `UrlParameterKind` is `'string' | 'number' | 'boolean'` or a readonly string array (a closed enum set).
- `ParametersOf<TFilters>` maps each filter name to a kind that fits its type, through `KindsOf`:
  - number fields take `'number'`.
  - boolean fields take `'boolean'`.
  - string fields take `'string'` or an enum array.
  - a `never` field takes an enum array.
  - any other type resolves to `never`, so it can't be declared.
- `parseUrlParameter(raw, kind)` is exported. It parses a raw string into its declared kind and returns `undefined` if invalid:
  - an empty string is invalid for `'string'`.
  - a blank or non-finite value is invalid for `'number'`.
  - only `"true"` and `"false"` are valid for `'boolean'`.
  - a value outside the set is invalid for an enum.
- Private helpers: `firstOf` takes the first value of a repeated query key. `positiveInteger` accepts only integers >= 1 for page and page size.

## Relationships
The listed neighbors are `scripts/lighthouse/evaluate.ts` and `tests/cross-cutting/module-map.spec.ts`. Nothing in this file imports or calls them, so I can't describe any interaction from the file alone.

The file's external dependencies are `vue` (`watch`) and `vue-router` (`useRoute`, `useRouter`).

## Notes
- **Hydration replaces filters.** It only happens if the URL contains at least one of the page's own keys (filters, `page` or `pageSize`). In that case `filters.value` is set to exactly what the URL holds, so absent or invalid params are dropped. A bare URL leaves the store's existing state alone.
- **One-time read.** The URL is not watched after load, so navigating to the same page with a different query does not re-apply it.
- **Order matters.** Page size is set before page, because the toolkit resets the page to 1 when the size changes. A missing or invalid `page` falls back to 1.
- **Sparse URLs.** `sync` omits empty strings, `page` 1, and a page size equal to its initial value. That initial value is captured when the composable is created.
- **Foreign keys.** Query keys the page doesn't own, such as tracking tags, are preserved on write.
- **History.** Writes use `router.replace`, so page changes don't add back-button entries. The promise is deliberately not awaited, because failed navigations are reported through the router's error handler.
- **Type constraint.** `filters` must be `Ref<TFilters> & Ref<AllOptional<TFilters>>`, because hydration builds the filters from any subset of keys. The `next as TFilters` cast relies on `params` typing and `AllOptional`.
- **Filter changes.** Only `page` and `pageSize` are watched. A filter change reaches the URL only when the page calls `sync()`.
