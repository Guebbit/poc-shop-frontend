---
source: src/modules/returns/domain/whole-return.ts
source_sha256: f3515e66e0cf7542011768a9bc166f14b69e6404cee8ecff6931922afa2db13a
context_sha256: cd721ceb180862a8a3775fad7f80eb315bf990c924292059d97aaf67b54d59cf
generated_at: 2026-12-14T12:35:50.994376+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/returns/domain/whole-return.ts

## Purpose
Provides a type guard that tells a full `Return` apart from a `ReturnListItem`. The store caches both under the same id, so a page that needs detail data has to check which one it is holding.

## Key elements
- `isWholeReturn(record)`: a type-predicate function (`record is Return`). It takes a `Return | ReturnListItem` and returns `true` when the record has a `lines` property. List rows are only previews and don't have `lines`.

## Relationships
- Imports the `Return` and `ReturnListItem` types from `@types`.
- Neighbors `src/modules/returns/index.ts` and `src/modules/returns/views/ReturnTarget.vue` are linked to this file in the dependency graph. The file content doesn't show how they use it.

## Notes
- The check is structural: it tests whether the `'lines'` key exists (`'lines' in record`), not the value. It relies on list items never carrying a `lines` key.
- Per the doc comment, detail-only parts of a page should wait for this guard to return `true` before rendering.
