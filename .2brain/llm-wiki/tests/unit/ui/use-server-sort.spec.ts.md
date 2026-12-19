---
source: tests/unit/ui/use-server-sort.spec.ts
<<<<<<< HEAD
source_sha256: e394e7d14916ba1f3f1f2ca747d76d6dce9c0eba2520be8d64c0c9536c994ce4
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T15:13:32.428076+00:00
=======
generated_at: 2026-12-19T06:49:36.880980+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# tests/unit/ui/use-server-sort.spec.ts

## Purpose
<<<<<<< HEAD
Vitest unit tests for the `useServerSort` composable. The composable keeps a single `filters.sort` CSV string behind two editors, a table header and a select. Each editor re-searches from page 1 when it changes the sort. The tests pin down how the stored CSV is read and written by both editors.

## Key elements
- `setup(sort?)`: test helper. It creates a `ref` of filters (`{ text: 'oak' }`, plus `sort` if given) and a `vi.fn()` `apply` spy. It calls `useServerSort({ filters, apply })` and returns `{ filters, apply, ...composable }`.
- Test cases in `describe('useServerSort')`:
  - **Reading a stored sort:** `'-price'` reads as table model `[{ key: 'price', order: 'desc' }]` and select value `'-price'`.
  - **Reading no sort:** it reads as `[]` for the table model and `null` for the select value.
  - **Header click:** setting `sortBy` to `[{ key: 'title', order: 'asc' }]` stores `sort: 'title'`. Other filters are kept and `apply` is called once.
  - **Clearing the table sort:** setting `sortBy` to `[]` deletes the `sort` key rather than storing an empty value. `text` is preserved and `apply` is called once.
  - **Select choice:** setting `choice` to `'-price'` stores it. Setting `null` removes the key (the default order). `apply` is called twice in total.

## Relationships
The graph lists no neighbors for this file. It imports `useServerSort` from the `@/ui/composables/use-server-sort` module and uses it through the returned `sortBy` (table model) and `choice` (select value) refs and the injected `apply` callback. It also uses Vue's `ref` and Vitest's `describe`/`it`/`expect`/`vi`.

## Notes
- Descending order is encoded as a `-` prefix in the CSV (`-price`), and ascending as a bare key (`title`).
- "No sort" is represented by the absence of the `sort` key, not by an empty string. The tests check this with `'sort' in filters.value`.
- `apply` is the re-search hook. Each write through either editor calls it exactly once.
- Only single-key sorts are exercised.
=======
Vitest unit tests for the `useServerSort` composable. The composable keeps a single `filters.sort` CSV string in sync with two editors, a table header (`sortBy`) and a select (`choice`). Each editor re-runs the search from page 1 through an `apply` callback when it changes the sort.

## Key elements
- `setup(sort?)`: test helper. It builds a `ref` of filters (`{ text: 'oak' }`, plus `sort` when one is given) and a `vi.fn()` `apply` spy. It then returns `filters`, `apply`, and whatever `useServerSort({ filters, apply })` returns (`sortBy`, `choice`).
- Read tests:
  - A stored `'-price'` reads as the table model `[{ key: 'price', order: 'desc' }]` and as the select value `'-price'`.
  - No sort reads as `[]` for the table model and `null` for the select value.
- Header write tests:
  - Setting `sortBy` to `[{ key: 'title', order: 'asc' }]` stores `sort: 'title'` and keeps the other filters (`text: 'oak'`). It calls `apply` exactly once.
  - Setting `sortBy` to `[]` deletes the `sort` key instead of storing an empty value. The other filters are kept and `apply` is called once.
- Select write test: setting `choice` to `'-price'` stores it. Setting it to `null` removes the `sort` key, so `null` means the default order. `apply` is called twice in total.

## Relationships
- The dependency graph lists no neighbors for this file.
- The file imports `useServerSort` from `@/ui/composables/use-server-sort.ts`, the only unit under test. It also imports `ref` from `vue` and `describe`, `it`, `expect` and `vi` from `vitest`. None of these are graph neighbors.

## Notes
- The tests only check `apply` call counts (once per change). They do not check what `apply` receives, so "from page 1" is not asserted here.
- A `-` prefix on a key means descending order. An unprefixed key means ascending.
>>>>>>> core
