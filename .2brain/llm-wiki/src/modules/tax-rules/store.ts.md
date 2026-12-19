---
source: src/modules/tax-rules/store.ts
source_sha256: f04976ab796e5f9434aca98b82f134838264ce5f69ed315890c550be0072ff4b
context_sha256: ab8ebee0f57fd66c3011b22d9d9cdface00ada55815f43853f27921000b3bf12
generated_at: 2026-12-19T11:51:14.743836+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/tax-rules/store.ts

## Purpose
Pinia store (`tax-rules`) holding the shop's three dated, add-only lists: VAT rates, country settings and exemption reasons. Each list is read one page at a time. Each add is one write followed by a reload of the first page, so the UI shows the server's row rather than a local guess. Entries are never edited or removed.

## Key elements
- `EntryPage<TEntry>`: exported interface with `items` and `totalPages`, the shape the screens read.
- `useTaxRulesStore`: the exported store. It wraps `useStructureRestApi` (resource key `tax-rules`, shared `queryClient`) to get `loading` and `fetchAny`. Every read and write runs through `fetchAny`.
- `rates`, `countrySettings`, `exemptionReasons`: refs holding the current page of each list. They start empty with `totalPages: 0`, and the entries are listed newest first.
- `pages`: a plain, non-reactive object that remembers the last page read for each list.
- `fetchRates`, `fetchCountrySettings`, `fetchExemptionReasons`: load a 1-based page through `listTaxRates`, `listCountrySettings` and `listExemptionReasons`. If no page is given, they use the last one read. They store `items` and `meta.totalPages`, and return the page.
- `addRate`, `addCountrySetting`, `addExemptionReason`: call `createTaxRate`, `createCountrySetting` and `createExemptionReason`, then reload page 1 of that list.
- A `useResetOnViewerChange` hook empties all three lists and sets the remembered pages back to 1 when the viewer changes.

## Relationships
- `TaxRateForm.vue`, `CountrySettingForm.vue` and `ExemptionReasonForm.vue` are the forms for the three entry types, and each matches one of the `add*` actions and request types.
- `TaxRates.vue` and `TaxCountryRules.vue` are the views that read the lists and `loading`.
- `index.ts` is the module entry.

## Notes
- Because `add*` reloads page 1, the remembered page for that list becomes 1. The user's previous page is not restored.
- `pages` is not reactive and is updated inside the fetch callback. It is set before the request resolves, so a failed load still leaves the requested page remembered.
- `addRate` is documented as a critical step-up action: the shared reauth prompt opens before the write. This file does not implement that prompt.
- The store does not validate `validFrom`. The server rejects dates before today in the shop's calendar.
- The three lists share one `loading` flag.
