---
source: tests/unit/ui/use-deleted-filter-options.spec.ts
<<<<<<< HEAD
generated_at: 2026-12-14T15:12:15.879762+00:00
=======
generated_at: 2026-12-19T06:48:46.295320+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# tests/unit/ui/use-deleted-filter-options.spec.ts

## Purpose
<<<<<<< HEAD
Vitest unit tests for `useDeletedFilterChoice`, the composable that backs the "Deleted" select shared by the products, users and orders lists. The API's default is `exclude`, so the select shows `exclude` while the store's filter is absent, and picking `exclude` clears the filter again.

## Key elements
- `setup(start?)`: test helper. It creates a `ref<DeletedFilter | undefined>` holding the starting value and passes `useDeletedFilterChoice` a getter and a setter over that ref. It returns `{ filter, choice }` so tests can assert on the underlying filter.
=======
Unit tests for the `useDeletedFilterChoice` composable (`src/ui/composables/use-deleted-filter-options.ts`). That composable is the model behind the "Deleted" select shared by the products, users and orders lists. `exclude` is the API's default, so the select displays it when the store's filter is absent, and choosing it clears the filter again.

## Key elements
- `setup(start?)`: test helper. It creates a `ref<DeletedFilter | undefined>` holding `start`. It passes a getter and a setter over that ref to `useDeletedFilterChoice`. It returns `{ filter, choice }`, so tests can check both the underlying filter and the composable's computed-style `choice`.
>>>>>>> core
- Test "reads an absent filter as exclude, and a set one as itself": with no filter, `choice.value` is `'exclude'`. After `filter.value = 'only'`, `choice.value` is `'only'`.
- Test "clears the filter when exclude is picked, and stores any other value": starting from `'include'`, setting `choice.value = 'exclude'` leaves `filter.value` as `undefined`. Setting `choice.value = 'only'` stores `'only'`.

## Relationships
<<<<<<< HEAD
- The file has no graph neighbors.
- Outside the graph, it imports `useDeletedFilterChoice` and the `DeletedFilter` type from `@/ui/composables/use-deleted-filter-options.ts`, the unit under test. It also uses `ref` from `vue` and `describe`/`it`/`expect` from `vitest`.

## Notes
- The composable takes a getter/setter pair instead of a store, so the tests use a plain `ref` and need no store.
- The values seen in the tests are `'exclude'`, `'include'` and `'only'`. The tests only treat `'exclude'` as special, mapped to and from an absent filter.
=======
- Imports `useDeletedFilterChoice` and the `DeletedFilter` type from the composable module under test, `src/ui/composables/use-deleted-filter-options.ts`. It has no graph neighbors.
- Uses `vitest` for the test runner and `vue`'s `ref` for the reactive filter state.

## Notes
- The composable takes a getter and a setter rather than a store. The tests substitute a local `ref` for the real store filter.
- The `DeletedFilter` values seen in the tests are `'exclude'`, `'include'` and `'only'`.
>>>>>>> core
