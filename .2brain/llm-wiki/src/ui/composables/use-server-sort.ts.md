---
source: src/ui/composables/use-server-sort.ts
generated_at: 2026-12-14T13:26:33.733754+00:00
model: claude-code:claude-sonnet-5-5
---

# src/ui/composables/use-server-sort.ts

## Purpose
A Vue composable that binds a list page's `filters.sort` (a wire CSV, so it can live in the URL) to the two things that edit it: a table's `v-model:sort-by` and a plain select. Either edit restarts the search from page 1, because the server sorts the whole result and page 3 of the old order means nothing in the new one.

## Key elements
- `useServerSort({ filters, apply })`: the composable. It returns a `ServerSort` object with two writable computed models.
- `ServerSortOptions<TFilters>`: the input type.
  - `filters`: a `Ref<TFilters>` where `TFilters extends { sort?: string }`. Only the `sort` field is read or written.
  - `apply`: the page's search-from-page-1 handler (`useListSearch().handleSearch`).
- `ServerSort`: the output type.
  - `sortBy`: a `WritableComputedRef<SortByModel>` for a table's `v-model:sort-by`. It reads via `sortByFromCsv(filters.sort)` and writes via `csvFromSortBy`.
  - `choice`: a `WritableComputedRef<string | null>` for a select. It holds the raw CSV, or `null` for the default order.
- `write(csv)`: an internal helper. It copies `filters.value`, deletes `sort` if `csv` is `undefined` (otherwise sets it), assigns the copy back to `filters.value`, then calls `apply()`.

## Relationships
- `scripts/lighthouse/evaluate.ts` is listed as a graph neighbor. The file content shows no direct interaction with it.

## Notes
- An `undefined` sort is deleted from the filters instead of stored, so the URL and the request never carry an empty `sort=`.
- `write` replaces `filters.value` with a new object rather than mutating it in place.
- `apply()`'s return value is discarded (`void apply()`), so errors or promises from the search are not awaited here.
- Both models trigger a re-search on every set, with no check that the value changed.
- Conversion between the table model and the CSV is delegated to `csvFromSortBy` and `sortByFromCsv` (with the `SortByModel` type), imported from `@/infrastructure/utils/sort.ts`.
