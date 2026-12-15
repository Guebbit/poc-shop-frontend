---
source: src/ui/molecules/page-size-options.ts
source_sha256: 1d136aa0376a62ae9965fcdabd9ee0811471c80855e390a4d1c8f4badb370fc1
context_sha256: 1ab238f2cbc5430219332e2f44d41ef03760b53727451bfaf698807d6245f86d
generated_at: 2026-12-14T13:30:07.562410+00:00
model: claude-code:claude-sonnet-5-5
---

# src/ui/molecules/page-size-options.ts

## Purpose
Holds the default page-size options (row counts) that `PageSizeSelect.vue` offers. It lives in its own file because a `<script setup>` component cannot carry a runtime named export that callers might want independently of the component.

## Key elements
- `DEFAULT_PAGE_SIZES` — exported array `[10, 25, 50]`. These are the row counts every list in the app offers unless a caller supplies its own.

## Relationships
- `PageSizeSelect.vue` (`src/ui/molecules/`) — the component these defaults are for, per the module doc comment. The file itself imports nothing.

## Notes
- Callers that need different sizes pass their own set instead of using this default. The file's comment gives admin's audit log, which passes a larger set, as an example.
