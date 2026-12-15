---
source: src/ui/composables/use-list-search.ts
generated_at: 2026-12-14T13:25:39.219213+00:00
model: claude-code:claude-sonnet-5-5
---

# src/ui/composables/use-list-search.ts

## Purpose
Provides the two handlers every filtered list page needs: apply the current filters starting from page 1, and clear all filters. It replaces four-line blocks that were duplicated across five list pages.

## Key elements
- `useListSearch(options)`: generic over `TFilters extends object`. It returns `{ handleSearch, handleReset }`.
  - `handleSearch`: sets `page` to 1, calls `onApplied?.()`, then returns `search()`.
  - `handleReset`: sets `filters.value = {}`, sets `page` to 1, calls `onApplied?.()`, then returns `search(true)`. The `true` forces a fetch past the cache.
- `ListSearchOptions<TFilters>`: the input object.
  - `filters`: the store's live filters ref.
  - `page`: the store's 1-based page ref.
  - `search`: the store's search trigger, `(force?: boolean) => Promise<unknown>`.
  - `onApplied`: optional callback that runs after the filters or page change and before the search. A page uses it to keep its URL in step, for example with `useListUrlState().sync`.
- `ListSearchHandlers`: the return type, with `handleSearch` and `handleReset` both typed `() => Promise<unknown>`.

## Relationships
No graph neighbors. The file imports only types (`Ref` from `vue`, `AllOptional` from `@/ui/types.ts`). The doc comments say list pages call it, and that `onApplied` is meant for `useListUrlState().sync`.

## Notes
- `filters` is typed `Ref<TFilters> & Ref<AllOptional<TFilters>>`, so every filter field must be optional. This makes the `{}` written on reset a valid `TFilters`.
- `handleReset` re-types the ref as `Ref<Partial<TFilters>>` so the `{}` write is type-checked.
- Only reset forces a fetch (`search(true)`). `handleSearch` calls `search()` without forcing.
- Both handlers reset `page` to 1 and call `onApplied` before `search`.
