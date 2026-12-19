---
source: src/modules/tax-rules/views/TaxRates.vue
source_sha256: 3dfad5a563338540762ac83327aa1ebec350286aa46ee9838d3f95f72ec60312
context_sha256: 610350ddcfb451cb28a22c61b2f3a26216702d0b6c5e559f14d9ac2d4489cd12
generated_at: 2026-12-19T11:52:32.255468+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/tax-rules/views/TaxRates.vue

## Purpose
Read-only page listing every VAT rate the server holds, newest first. Entries are never edited. A newer entry for the same tax class replaces an older one, so the list doubles as the history an accountant reads. The page also shows the add form to users allowed to create rules.

## Key elements
- **Named script block** exports `name: 'TaxRatesPage'`. This gives the component a stable name for devtools and `<KeepAlive>`, since `<script setup>` can't declare one.
- **`page`** is a one-based ref, bound to `ListPagination` through `v-model`.
- **`failed`** is a ref set when the last read failed. It switches the empty-table text between `generic.load-failed` and `generic.no-data`.
- **`load()`** calls `fetchRates(page.value)`. On success it clears `failed`. On error it sets `failed` and shows toasts through `notifyErrorMessages(addMessage, error)`.
- **`onMounted(load)` and `watch(page, load)`** load the first page on mount and reload whenever the page changes.
- **`tableHeaders`** is a computed list of five i18n-titled columns: `taxClass`, `rate`, `validFrom`, `createdBy`, `createdAt`.
- **Template** renders:
  - `TaxRateForm`, shown only if `session.can('create', 'TaxRule')`.
  - A `DataTable` fed by `rates.items`, with custom cell slots for tax class (translated via `tax-rules-classes.*`), rate (`formatPercent`), valid-from (`formatDay`) and created-at (`formatDate`).
  - A `ListPagination` with `length` set to `rates.totalPages`.

## Relationships
- **`src/modules/tax-rules/store.ts`**: `useTaxRulesStore()` supplies `rates` and `loading` (via `storeToRefs`) and the `fetchRates` action.
- **`src/modules/tax-rules/components/TaxRateForm.vue`**: the add form, embedded at the top of the page.
- **`src/infrastructure/utils/logger.ts`**: the view doesn't import it. The link is only in the dependency graph.
- **`src/modules/tax-rules/tests/rates-view.spec.ts`**: the spec covering this view.

## Notes
- The `createdBy` column has no custom slot, so it shows the raw value.
- The view only gates the form with `session.can('create', 'TaxRule')`. Any server-side enforcement isn't visible here.
- `fetchRates` rejections are handled inside `load`, so a failed read shows a toast and the empty-state message instead of throwing.
