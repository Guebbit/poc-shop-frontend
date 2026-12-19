---
source: src/modules/tax-rules/views/TaxCountryRules.vue
source_sha256: 6aec4218f1d2117ca846d0ce03debe2b71475be8e0e1a906581968c09e047267
context_sha256: dc49b43d64a476a63770ce734853f2087a5f1e5202886b939f727395ddf657a9
generated_at: 2026-12-19T11:52:19.825703+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/tax-rules/views/TaxCountryRules.vue

## Purpose
Page view for a country's VAT rules. It shows two read-only, paginated lists: country settings (allowed product categories plus the stamp rule) and exemption reasons. Each list has an add form, shown only to accounts allowed to create tax rules. The lists show every entry, newest first. A newer entry replaces an older one from its day, and nothing is edited.

## Key elements
- **Named component block**: a plain `<script>` block exports `name: 'TaxCountryRulesPage'`, so the SFC has a stable name for devtools and `<KeepAlive>`. `<script setup>` can't declare one.
- **`settingsPage` / `reasonsPage`**: one-based page refs, one per list.
- **`failed`**: set to true when a read fails. It switches the empty-table text from "no data" to "load failed". Nothing in this file resets it.
- **`onFailed`**: sets `failed` and shows an error toast via `notifyErrorMessages` and the notifications store's `addMessage`.
- **`loadSettings` / `loadReasons`**: call `fetchCountrySettings(page)` and `fetchExemptionReasons(page)`. Rejections go to `onFailed`, and the promise resolves to `undefined` either way.
- **Load triggers**: `onMounted` loads both lists in parallel. A `watch` on each page ref reloads that list.
- **`settingHeaders`**: computed, i18n-driven columns `validFrom`, `allowedCategories`, `stamp`, `createdBy`.
- **`reasonHeaders`**: computed columns `key`, `validFrom`, `vatex`, `naturaCode`, `text`, `legalReference`, `createdBy`.
- **Template**: two sections, `settings-section` and `reasons-section`. Each has a heading, an optional form, a `DataTable` and a `ListPagination`.
  - Settings table slots:
    - `validFrom` is rendered with `formatDay`.
    - `allowedCategories` is translated per category via `tax-rules-categories.*` and comma-joined.
    - `stamp` is rendered through the `tax-country-page.stamp-summary` message (amount, threshold, Natura codes), or `EMPTY_VALUE` when there is no stamp.
  - Reasons table slots:
    - `validFrom` is rendered with `formatDay`.
    - `vatex` falls back to `EMPTY_VALUE` when it is null or undefined.

## Relationships
- **`src/modules/tax-rules/store.ts`**: `useTaxRulesStore` supplies `countrySettings`, `exemptionReasons` and `loading` (via `storeToRefs`), plus the two fetch actions. The tables read `.items` and the paginators read `.totalPages`.
- **`src/modules/tax-rules/components/CountrySettingForm.vue`** and **`src/modules/tax-rules/components/ExemptionReasonForm.vue`**: the add forms. Each renders only when the session permits creating a `TaxRule` (`create:TaxRule`).
- **`src/modules/tax-rules/tests/country-rules-view.spec.ts`**: the spec for this view.

## Notes
- Both tables share one `loading` flag and one `failed` flag from the store and this component. A failure in either list changes the empty text of both tables, and either list's fetch turns on loading for both.
- The two forms are gated by the same `create:TaxRule` permission. Hiding them is a UI gate only.
- The `data-test` hooks `settings-section`, `reasons-section`, `setting-row`, `reason-row`, `settings-pagination` and `reasons-pagination` are the test selectors.
