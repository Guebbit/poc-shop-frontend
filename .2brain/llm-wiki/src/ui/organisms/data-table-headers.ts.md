---
source: src/ui/organisms/data-table-headers.ts
source_sha256: 1ab77534a2596bfac7641ce7b5d81e5e1b2d20497dbf30b2b1b6b6a72d9a4441
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T13:32:41.025284+00:00
model: claude-code:claude-sonnet-5-5
---

# src/ui/organisms/data-table-headers.ts

## Purpose
Defines the column-definition types that `DataTable` accepts. It lives in its own module because the two header shapes form a union, and `<script setup>` allows an exported `interface` but not an exported `type`.

## Key elements
- `CoreDataTableHeader<T>` (exported): the union `CoreDataTableFieldHeader<T> | CoreDataTableSyntheticHeader`. It describes one column, which is either a field of the row or explicitly not one.
- `CoreDataTableFieldHeader<T>` (not exported): a column that reads a field off the row. Its `key` is `Extract<keyof T, string>`, so the key must be one of the row type's own keys.
- `CoreDataTableSyntheticHeader` (not exported): a column that reads no field, such as an actions cell or a computed badge. Its `key` is any `string`. `synthetic: true` is required, and its content comes from the matching `item.<key>` slot.
- Shared optional properties on both shapes:
  - `title` (required).
  - `width`.
  - `minWidth`.
  - `maxWidth`. These three accept `string | number`.
  - `fixed?: 'start'`, which pins the column to the start edge while the rest scrolls sideways. Vuetify gives it a background and a sticky position.

## Relationships
No dependency-graph neighbors. The file has no imports and only exports a type. Per its doc comment, `DataTable` is the consumer.

## Notes
- The typed `key` is there to catch typos. A key naming a field the row lacks renders the empty glyph in every row without any error. The doc comment cites a `key: 'total'` on `Order`, which has `totalItems`, `totalQuantity` and `totalPrice` but no `total`. It shipped, and a visual baseline recorded the em dashes as expected output.
- `synthetic` is required rather than inferred, so a typo cannot satisfy the synthetic shape by accident. An unlisted key has to be declared deliberately.
- The width, pinning and sizing properties are duplicated across the two interfaces instead of shared through a base type.
