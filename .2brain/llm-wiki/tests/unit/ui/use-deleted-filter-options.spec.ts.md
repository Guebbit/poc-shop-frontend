---
source: tests/unit/ui/use-deleted-filter-options.spec.ts
generated_at: 2026-12-19T12:34:16.423757+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/ui/use-deleted-filter-options.spec.ts

## Purpose
Unit tests for `useDeletedFilterChoice`, the model behind the "Deleted" select shared by the products, users and orders lists. The API's default is `exclude`, so the select displays `exclude` while the store's filter is absent. Picking `exclude` clears the filter again.

## Key elements
- `setup(start?)`: test helper. It holds a `ref<DeletedFilter | undefined>` and builds the composable from a getter and a setter over that ref. It returns both `filter` (for assertions) and `choice`.
- Test "reads an absent filter as exclude, and a set one as itself": `choice.value` is `'exclude'` when the filter is undefined. After `filter.value = 'only'`, `choice.value` is `'only'`.
- Test "clears the filter when exclude is picked, and stores any other value": starting from `'include'`, setting `choice.value = 'exclude'` leaves `filter.value` undefined. Setting `choice.value = 'only'` stores `'only'`.

## Relationships
The graph lists no neighbors for this file. It imports `useDeletedFilterChoice` and the `DeletedFilter` type from `@/ui/composables/use-deleted-filter-options.ts`, which is the only code under test. It also uses `vitest` and Vue's `ref`.

## Notes
- The composable takes a getter and a setter instead of a store. The tests stand in for the store with a plain `ref`.
- Filter values seen in the tests are `'include'`, `'only'` and `'exclude'`. `'exclude'` is the only one that maps to an absent (undefined) filter.
