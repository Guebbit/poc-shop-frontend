---
source: src/infrastructure/utils/sort.ts
source_sha256: 28a6d33da223d983b1182d8aef245890558c9bff00f80a08a0987c37a755acd0
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T10:04:06.539036+00:00
model: claude-code:claude-sonnet-5-5
---

# src/infrastructure/utils/sort.ts

## Purpose
Pure helpers for the server's `sort` grammar (JSON:API style, e.g. `-price,title`) and its two client-side shapes: the CSV string held in a URL or filter box, and Vuetify's `{ key, order }[]` model edited by a table header. It exists so every list page shares one reading of the grammar.

## Key elements
- `SortByModel`: type for Vuetify's `v-data-table` `sort-by` model (`order` may be `boolean | 'asc' | 'desc'`).
- `SingleSort`: `{ key, descending }`, the one sort the UI drives (the server accepts up to three, but a header click replaces the sort rather than stacking).
- `firstSortOf(csv)`: parses the first CSV token into a `SingleSort`. Returns `undefined` for `undefined`, empty, or a lone `-`.
- `sortToken(sort)`: formats a `SingleSort` as `price` or `-price`.
- `sortByFromCsv(csv)`: CSV to a one-entry Vuetify model (`'asc'`/`'desc'`), or `[]` when there is no sort.
- `csvFromSortBy(sortBy)`: Vuetify model to a wire token. Only the first entry counts, and only `'asc'`/`'desc'` count as a direction. Anything else returns `undefined`, meaning the sort was cleared.
- `sortTokensOf(csv, allowed)`: validates every CSV token against the values of a contract enum object (e.g. `ProductSortItem`). Returns the typed `TToken[]`, or `undefined` if the CSV is empty or any token is invalid.
- `sortFieldsOf(allowed)`: bare field names (leading `-` stripped, deduplicated) from the enum object's values.

## Relationships
No graph neighbors. The file has no imports and is self-contained. Its doc comments refer to list pages, tables and the generated contract enums (such as `ProductSortItem`) as its consumers.

## Notes
- `sortTokensOf` is all-or-nothing. One bad token discards the whole list, so a hand-edited URL never reaches the API only to be refused with a 422.
- `firstSortOf` and `csvFromSortBy` read only the first sort. Extra CSV tokens are ignored there, whereas `sortTokensOf` keeps all valid tokens.
- `sortTokensOf` trims tokens and drops empty ones before validating.
