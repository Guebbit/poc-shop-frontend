---
source: src/ui/molecules/BrowserStorageRow.vue
source_sha256: 123c5a2781c2a251e2d548945cee5a6cdd61b555e279268a634f4cdf015219c7
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T13:27:31.198956+00:00
model: claude-code:claude-sonnet-5-5
---

# src/ui/molecules/BrowserStorageRow.vue

## Purpose
A Vue single-file component that renders one `<tr>` of the privacy page's cookies-and-storage table. Each cell is a translation key under `browser-storage`. The table's owner and every module that fills the table render this same row component, so the cells stay consistent.

## Key elements
- **Props**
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
