---
source: src/modules/shop/static-page-paragraphs.ts
source_sha256: 1a43f85f433339b39c6352d99178969f96b5bb14fced133b40abd191263d2acf
context_sha256: 0205050a3319ed6afabe253f51c70554e0b551e840d1a47bc113ecde8d4ff648
generated_at: 2026-12-14T12:44:24.860634+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/shop/static-page-paragraphs.ts

## Purpose
Provides a small helper that reads a list of paragraphs from the i18n dictionary and returns them as rendered strings. It supplies the shop's prose content: the About page and the accessibility statement on the Terms page.

## Key elements
- `staticPageParagraphs(tm, rt, path): string[]` is the only export.
  - `tm` is the `useI18n().tm` function. It looks up the value at `path`.
  - `rt` is the `useI18n().rt` function. It processes each message for rich-text formatting.
  - `path` is the dictionary path that holds the paragraph array.
  - If the lookup result is an array, it returns each entry run through `rt`. If not, it returns `[]`.

## Relationships
- `src/modules/shop/views/AboutPage.vue` is a neighbor in the dependency graph. The file header names the About page as a consumer of this helper.
- `src/modules/shop/components/ShopAccessibilityStatement.vue` is also a neighbor. The file header names the accessibility statement on the Terms page as a consumer.

## Notes
- `tm` returns `{}` for a path the dictionary does not carry. An empty object treated as an array would render nothing, so any non-array result is turned into an empty list.
- The function does not import i18n itself. Callers pass in `tm` and `rt` from their own `useI18n()` call, so the helper has no dependencies and no Vue or i18n coupling.
- Array entries are cast to `string` before `rt` is applied, and their types are not checked at runtime.
