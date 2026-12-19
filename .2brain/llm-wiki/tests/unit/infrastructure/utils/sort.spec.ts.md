---
source: tests/unit/infrastructure/utils/sort.spec.ts
<<<<<<< HEAD
generated_at: 2026-12-14T14:51:58.627634+00:00
=======
generated_at: 2026-12-19T06:41:21.361538+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# tests/unit/infrastructure/utils/sort.spec.ts

## Purpose
<<<<<<< HEAD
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
=======
Vitest unit tests for the client-side `sort` helpers in `src/infrastructure/utils/sort.ts`. These helpers translate between a URL's CSV sort string, Vuetify's `{ key, order }[]` sort model, and the API contract's list of allowed sort tokens. The file's header comment says the server half of the grammar is documented in a separate backend reference (`sorting.md`).

## Key elements
- `allowed` — a fixture token table (`{ a: 'price', b: '-price', c: 'title', d: '-title' }`) used by the contract-related tests.
- `firstSortOf` — the first token of a CSV becomes `{ key, descending }`. A leading `-` means descending, and surrounding whitespace is trimmed. `undefined`, `''`, `'-'` and `',price'` all give `undefined`.
- `sortToken` — turns `{ key, descending }` back into a token, using a `-` prefix for descending.
- `sortByFromCsv` — turns a CSV into a one-entry Vuetify array with `order: 'asc' | 'desc'`. Absent input gives `[]`.
- `csvFromSortBy` — turns a Vuetify sort array back into a token. An empty array gives `undefined`. A boolean or missing `order` is not treated as a direction and also gives `undefined`.
- `sortTokensOf` — takes a CSV and a token table. It returns the token list only if every token is one the table names. If any token is unknown (for example `password`), or the input is absent or blank, it returns `undefined`, so the client never sends a sort the API would refuse.
- `sortFieldsOf` — lists each field once, without the `-` variant (`['price', 'title']`).

## Relationships
It has no graph neighbors. It imports only `vitest` and the module under test, `src/infrastructure/utils/sort.ts` (imported via the `@/` alias).

## Notes
- The tests cover only the first token of a CSV for the table model. `-price,title` is checked only through `firstSortOf` and `sortTokensOf`.
- `sortTokensOf` rejects the entire sort if any one token is unknown. It does not filter out the bad tokens.
>>>>>>> core
