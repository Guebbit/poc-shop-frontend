---
source: src/ui/molecules/BrowserStorageRow.vue
generated_at: 2026-12-19T11:56:49.869935+00:00
model: claude-code:claude-sonnet-5-5
---

# src/ui/molecules/BrowserStorageRow.vue

## Purpose
A Vue single-file component that renders one `<tr>` of the privacy page's cookies-and-storage table. Each cell is a translation key under `browser-storage`. The table's owner and each module that fills it render this same row component, so the cells stay consistent.

## Key elements
- **Props**
  - `item: BrowserStorageItem`: the cookie or storage key the row describes. It supplies `id`, `kind`, `setter`, `party` and `necessity`.
  - `lifetime?: string`: optional text for the lifetime cell, for rows whose lifetime the deployment states at runtime. If it is absent, the row's own `browser-storage.rows.<id>.lifetime` translation is used.
- **`t`** from `useI18n()` (vue-i18n) translates every cell.
- **Template**
  - The `<tr>` carries `data-test="storage-row-<item.id>"`.
  - The row header `<th scope="row">` shows the storage name as `<code>`, looked up with `BROWSER_STORAGE_NAME[item.id]`. It also has a default `<slot />` for extra content after the name.
  - The cells, in order, are: kind, setter, party, purpose, lifetime and necessity.
  - The translation keys are `browser-storage.kind.<kind>`, `.setter.<setter>`, `.party.<party>`, `.rows.<id>.purpose`, `.rows.<id>.lifetime` and `.necessity.<necessity>`.

## Relationships
This file has no graph neighbors. It imports `BROWSER_STORAGE_NAME` and the `BrowserStorageItem` type from `@/infrastructure/browser-storage.ts`, and it uses `vue-i18n` for translations. The file's doc comment says the table's owner and each module that fills the table render it.

## Notes
- Every row needs matching translation entries for its `id`, `kind`, `setter`, `party` and `necessity`, because the keys are built dynamically from the item's fields.
- The row renders only `<tr>`, so it must be placed inside a `<tbody>` (or other table section) provided by the parent.
