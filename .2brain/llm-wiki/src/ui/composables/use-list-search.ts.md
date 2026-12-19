---
source: src/ui/composables/use-list-search.ts
generated_at: 2026-12-19T11:55:50.158613+00:00
model: claude-code:claude-sonnet-5-5
---

# src/ui/composables/use-list-search.ts

## Purpose
Provides the two handlers every filtered list page needs: apply the current filters starting from page 1, and clear all filters. It replaces the same four lines that five list pages each carried.

## Key elements
- `useListSearch(options)`: generic over `TFilters extends object`. Returns `{ handleSearch, handleReset }`.
  - `handleSearch`: sets `page` to 1, calls `onApplied?.()`, then calls `search()`.
  - `handleReset`: writes `{}` to `filters`, sets `page` to 1, calls `onApplied?.()`, then calls `search(true)`. The `true` forces a fetch past the cache.
- `ListSearchOptions<TFilters>`: the input.
  - `filters`: the store's filters ref, typed `Ref<TFilters> & Ref<AllOptional<TFilters>>`.
  - `page`: a 1-based `Ref<number>`.
  - `search`: `(force?: boolean) => Promise<unknown>`.
  - `onApplied`: optional callback that runs after the filters or page change and before the search. A page can use it to keep its URL in sync, for example with `useListUrlState().sync`.
- `ListSearchHandlers`: the return type. Both handlers return the promise from `search`.

## Relationships
- The graph lists no neighbors, and the file has no dependencies on other modules beyond type-only imports (`Ref` from `vue`, `AllOptional` from `@/ui/types.ts`).
- The docs mention `useListUrlState().sync` only as an example `onApplied` callback.

## Notes
- Every field of `TFilters` must be optional, which is what `AllOptional` enforces. Reset writes `{}`, so `{}` has to be a valid `TFilters`.
- `handleReset` re-types `options.filters` as `Ref<Partial<TFilters>>` before the write, so the assignment is type-checked.
- `onApplied` runs before `search` in both handlers.
- The composable holds no state of its own. It only operates on the refs and the search function it is given.
