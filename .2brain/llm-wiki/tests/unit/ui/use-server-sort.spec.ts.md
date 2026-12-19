---
source: tests/unit/ui/use-server-sort.spec.ts
generated_at: 2026-12-19T12:35:18.726704+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/ui/use-server-sort.spec.ts

## Purpose
Vitest unit tests for the `useServerSort` composable (`src/ui/composables/use-server-sort.ts`). The composable keeps a single `filters.sort` CSV string in sync with two editors, a table header and a select. Changing the sort through either editor calls `apply`, which re-searches from page 1.

## Key elements
- **`setup(sort?)`**: test helper. It builds a `ref` of filters (`{ text: 'oak' }`, plus `sort` if given) and a `vi.fn()` `apply` spy. It calls `useServerSort({ filters, apply })` and returns `{ filters, apply, ...composable }`.
- **`sortBy`**: the table-header model, an array of `{ key, order }`.
- **`choice`**: the select value, a string or `null`.
- **Test cases:**
  - Reading a stored `-price` gives `sortBy` of `[{ key: 'price', order: 'desc' }]` and a `choice` of `'-price'`.
  - Reading no sort gives `sortBy` of `[]` and a `choice` of `null`.
  - Setting `sortBy` to `[{ key: 'title', order: 'asc' }]` stores `sort: 'title'`, keeps the other filters (`text`), and calls `apply` once.
  - Setting `sortBy` to `[]` deletes the `sort` key instead of storing an empty value, keeps `text`, and calls `apply` once.
  - Setting `choice` to `'-price'` stores it. Setting `choice` to `null` removes the `sort` key (the default order). `apply` is called twice in total.

## Relationships
No graph neighbors are listed. The file imports `useServerSort` from the `@/ui/composables/use-server-sort.ts` module alias. It also uses Vue's `ref` and Vitest's `describe`, `it`, `expect` and `vi`.

## Notes
- A `-` prefix in the CSV means descending order. An unprefixed key means ascending.
- A cleared sort removes the `sort` key from `filters`. It is never stored as an empty string.
- Each write through either editor triggers exactly one `apply` call.
