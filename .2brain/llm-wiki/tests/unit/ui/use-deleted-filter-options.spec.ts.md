---
source: tests/unit/ui/use-deleted-filter-options.spec.ts
generated_at: 2026-12-14T15:12:15.879762+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/ui/use-deleted-filter-options.spec.ts

## Purpose
Vitest unit tests for `useDeletedFilterChoice`, the composable that backs the "Deleted" select shared by the products, users and orders lists. The API's default is `exclude`, so the select shows `exclude` while the store's filter is absent, and picking `exclude` clears the filter again.

## Key elements
- `setup(start?)`: test helper. It creates a `ref<DeletedFilter | undefined>` holding the starting value and passes `useDeletedFilterChoice` a getter and a setter over that ref. It returns `{ filter, choice }` so tests can assert on the underlying filter.
- Test "reads an absent filter as exclude, and a set one as itself": with no filter, `choice.value` is `'exclude'`. After `filter.value = 'only'`, `choice.value` is `'only'`.
- Test "clears the filter when exclude is picked, and stores any other value": starting from `'include'`, setting `choice.value = 'exclude'` leaves `filter.value` as `undefined`. Setting `choice.value = 'only'` stores `'only'`.

## Relationships
- The file has no graph neighbors.
- Outside the graph, it imports `useDeletedFilterChoice` and the `DeletedFilter` type from `@/ui/composables/use-deleted-filter-options.ts`, the unit under test. It also uses `ref` from `vue` and `describe`/`it`/`expect` from `vitest`.

## Notes
- The composable takes a getter/setter pair instead of a store, so the tests use a plain `ref` and need no store.
- The values seen in the tests are `'exclude'`, `'include'` and `'only'`. The tests only treat `'exclude'` as special, mapped to and from an absent filter.
