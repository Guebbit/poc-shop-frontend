---
source: tests/unit/infrastructure/utils/sort.spec.ts
generated_at: 2026-12-19T12:23:49.855616+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/infrastructure/utils/sort.spec.ts

## Purpose
Vitest unit tests for the client-side `sort` helpers in `src/infrastructure/utils/sort.ts`. They cover how a sort is represented in a URL as a CSV, in Vuetify's `{ key, order }[]` table model, and as a token list checked against the API contract. A header comment says the server-side half of the grammar is documented in the backend's sorting reference.

## Key elements
- `allowed` — a fixture table mapping keys to wire values (`price`, `-price`, `title`, `-title`). It is the stand-in contract for the token tests.
- `firstSortOf` — reads the first token of a CSV into `{ key, descending }`.
  - `-price,title` gives `{ key: 'price', descending: true }`.
  - Surrounding whitespace is trimmed.
  - `undefined`, `''`, `'-'` and `',price'` give `undefined`.
- `sortToken` — turns `{ key, descending }` into a string, with a `-` prefix when descending.
- `sortByFromCsv` / `csvFromSortBy` — convert between the CSV and Vuetify's `{ key, order: 'asc' | 'desc' }[]`.
  - Absent input gives `[]`.
  - An empty array gives `undefined`.
  - A boolean `order`, or a missing `order`, is not read as a direction, so the result is `undefined`.
- `sortTokensOf(csv, allowed)` — returns the token list only if every token is in the contract.
  - If any token is unknown (for example `password` or `nope`), the whole sort is dropped and `undefined` is returned, so the client never sends what the API would refuse.
  - Absent or blank input (`undefined`, `' , '`) also gives `undefined`.
- `sortFieldsOf(allowed)` — lists each field once, without the `-` twin (`['price', 'title']`).

## Relationships
The graph lists no neighbors for this file. The tests import `describe`, `it` and `expect` from `vitest`, and the helpers under test from the `sort.ts` module in `src/infrastructure/utils`, through the `@/infrastructure/utils/sort.ts` alias.

## Notes
- `sortByFromCsv` and `csvFromSortBy` are only tested with a single sort entry. `firstSortOf` and `sortTokensOf` are the ones tested with multi-token CSVs.
- The tests expect `sortTokensOf` to drop the whole sort rather than filter out the unknown tokens.
