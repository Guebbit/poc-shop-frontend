---
source: tests/unit/infrastructure/utils/sort.spec.ts
generated_at: 2026-12-14T14:51:58.627634+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/infrastructure/utils/sort.spec.ts

## Purpose
Vitest unit tests for the client-side `sort` helpers in `@/infrastructure/utils/sort.ts`. They cover the client half of the `sort` grammar: the CSV string held in a URL, Vuetify's `{ key, order }[]` table model, and the contract's allowed token list. The file's header comment says the server half is documented in a separate backend reference doc (`sorting.md`).

## Key elements
- `allowed` — a test fixture mapping keys to wire values: `price`, `-price`, `title`, `-title`.
- `firstSortOf` tests — parses the first CSV token into `{ key, descending }`. Trims whitespace, treats a leading `-` as descending, and uses only the first token. Returns `undefined` for `undefined`, `''`, `'-'` and `',price'`.
- `sortToken` tests — spells a descending sort with a `-` prefix and an ascending one with none.
- "the table model" tests:
  - `sortByFromCsv` turns a CSV into one Vuetify entry (`order: 'desc'` or `'asc'`), or `[]` for no sort.
  - `csvFromSortBy` turns a Vuetify entry back into a token, or `undefined` for an empty list.
  - A boolean or missing `order` is not read as a direction, so `csvFromSortBy` returns `undefined`.
- `sortTokensOf` tests — returns the token list only if every token is in the allowed table. A single unknown token (e.g. `password`, `nope`) drops the whole sort and returns `undefined`. Absent or blank input also returns `undefined`.
- `sortFieldsOf` tests — lists each field once, without its `-` twin: `['price', 'title']`.

## Relationships
This file has no graph neighbors. It imports `csvFromSortBy`, `firstSortOf`, `sortByFromCsv`, `sortFieldsOf`, `sortToken` and `sortTokensOf` from the module under test (the `@/infrastructure/utils/sort.ts` alias) and tests only those.

## Notes
- Unknown tokens invalidate the whole sort rather than being filtered. The test names say this avoids sending the API something it would refuse.
- Only the first token is used by `firstSortOf` and by the one-entry Vuetify model.
