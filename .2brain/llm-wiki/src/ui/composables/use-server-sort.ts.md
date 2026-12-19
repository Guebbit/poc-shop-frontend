---
source: src/ui/composables/use-server-sort.ts
source_sha256: f5fa215ac8f06561d028d65364ff12bf9aed896f15eb735fe8f9320135600794
context_sha256: db7a32aaf1f6be7c4256e403080ed2dd6e74841295608cadecd7e337777ee129
generated_at: 2026-12-19T11:56:09.168816+00:00
model: claude-code:claude-sonnet-5-5
---

# src/ui/composables/use-server-sort.ts

## Purpose
A Vue composable that binds a list page's `filters.sort` (a wire CSV string, so it can live in the URL) to the two things that edit it: a table's `v-model:sort-by` and a plain select. Any edit restarts the search from page 1, because the server sorts the whole result and a page number from the old order is meaningless.

## Key elements
- `useServerSort({ filters, apply })`: the only function. It returns `{ sortBy, choice }`.
- `ServerSortOptions<TFilters extends { sort?: string }>`: input type.
  - `filters`: a `Ref` to the store's live filters. Only the `sort` field is read or written.
  - `apply`: the page's search-from-page-1 handler, documented as `useListSearch().handleSearch`.
- `ServerSort`: return type with two writable computeds.
  - `sortBy`: for the table's `v-model:sort-by`. It reads with `sortByFromCsv(filters.sort)` and writes with `csvFromSortBy(value)`.
  - `choice`: for a select. It is the raw CSV, or `null` for the default order.
- Internal `write(csv)`: copies the filters, sets `sort` (or deletes it when `undefined`), assigns the copy back to `filters.value`, then calls `apply()`. The result of `apply()` is discarded (`void`).

## Relationships
- `scripts/lighthouse/evaluate.ts` is listed as a graph neighbor. The file content shows no direct interaction with it.

## Notes
- `undefined` is deleted from the filters instead of stored, so the URL and the request never carry an empty `sort=`.
- `filters.value` is replaced with a new object on each write, not mutated in place.
- Every set on either model triggers `apply()`, so setting a model programmatically also re-searches.
