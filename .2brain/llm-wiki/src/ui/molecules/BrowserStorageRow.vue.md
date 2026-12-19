---
source: src/ui/molecules/BrowserStorageRow.vue
<<<<<<< HEAD
source_sha256: 123c5a2781c2a251e2d548945cee5a6cdd61b555e279268a634f4cdf015219c7
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T13:27:31.198956+00:00
=======
generated_at: 2026-12-19T06:24:39.664057+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# src/ui/molecules/BrowserStorageRow.vue

## Purpose
Renders a single `<tr>` of the privacy page's cookies-and-storage table. Each row shows the item's name followed by its kind, setter, party, purpose, lifetime and necessity, with every cell text coming from a translation key under `browser-storage`. The table's owner and each module that fills it use this same row component, so the cells stay consistent.

## Key elements
- **Props**
<<<<<<< HEAD
  - `item: BrowserStorageItem` is the cookie or storage key the row describes. It supplies `id`, `kind`, `setter`, `party` and `necessity`.
  - `lifetime?: string` overrides the lifetime cell for rows whose lifetime the deployment states at runtime. When it is absent, the row's own `browser-storage.rows.<id>.lifetime` translation is used.
- **`t`** comes from `useI18n()` (vue-i18n) and translates every cell.
- **Template**
  - The `<tr>` has `data-test="storage-row-<item.id>"`.
  - The first cell is `<th scope="row">`. It holds `<code>` with the name from `BROWSER_STORAGE_NAME[item.id]`, followed by a default `<slot />`.
  - The remaining cells are `<td>` elements, in this order:
    1. kind: `browser-storage.kind.<kind>`
    2. setter: `browser-storage.setter.<setter>`
    3. party: `browser-storage.party.<party>`
    4. purpose: `browser-storage.rows.<id>.purpose`
    5. lifetime: the `lifetime` prop, or `browser-storage.rows.<id>.lifetime`
    6. necessity: `browser-storage.necessity.<necessity>`

## Relationships
The dependency graph lists no neighbors for this file, so it has no graph-tracked interactions. It only uses `vue-i18n` (via `useI18n`) for translations.

## Notes
- The default slot sits inside the name `<th>`, after the `<code>` name. Parents can use it for extra content next to the name.
- Each row needs translation entries at `browser-storage.rows.<id>.purpose` and, unless `lifetime` is passed, `browser-storage.rows.<id>.lifetime`. The kind, setter, party and necessity values must also have matching keys.
- The component renders only a `<tr>`, so it must be placed inside a table body.
=======
  - `item: BrowserStorageItem`: the cookie or storage key the row describes.
  - `lifetime?: string`: optional text for the lifetime cell, for rows whose lifetime the deployment states at runtime. If absent, the row's own `browser-storage.rows.<id>.lifetime` translation is used.
- **Default slot**: rendered inside the `<th scope="row">`, after the name.
- **Name cell**: `<th scope="row">` with `<code>{{ BROWSER_STORAGE_NAME[item.id] }}</code>`.
- **Data cells** (`<td>`, via `useI18n().t`):
  - kind: `browser-storage.kind.<item.kind>`
  - setter: `browser-storage.setter.<item.setter>`
  - party: `browser-storage.party.<item.party>`
  - purpose: `browser-storage.rows.<item.id>.purpose`
  - lifetime: the `lifetime` prop, else `browser-storage.rows.<item.id>.lifetime`
  - necessity: `browser-storage.necessity.<item.necessity>`
- **Test hook**: the `<tr>` has `data-test="storage-row-<item.id>"`.

## Relationships
- The file has no graph neighbors. It imports `vue-i18n` for all cell text, plus `BROWSER_STORAGE_NAME` and the `BrowserStorageItem` type from `@/infrastructure/browser-storage.ts`. These are plain imports, not graph neighbors. The name map supplies the displayed name, and the item supplies the ids and enum values that build the translation keys.
- Its doc comment says the table's owner and the modules that fill the table render it.

## Notes
- The component outputs a bare `<tr>`, so it must be placed inside a `<table>`, normally within a `<tbody>`.
- Every `item.id`, `kind`, `setter`, `party` and `necessity` value needs a matching translation key under `browser-storage`. Otherwise the cell shows vue-i18n's missing-key fallback.
>>>>>>> core
