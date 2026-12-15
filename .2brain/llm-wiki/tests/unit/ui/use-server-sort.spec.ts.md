---
source: tests/unit/ui/use-server-sort.spec.ts
source_sha256: e394e7d14916ba1f3f1f2ca747d76d6dce9c0eba2520be8d64c0c9536c994ce4
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T15:13:32.428076+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/ui/use-server-sort.spec.ts

## Purpose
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
