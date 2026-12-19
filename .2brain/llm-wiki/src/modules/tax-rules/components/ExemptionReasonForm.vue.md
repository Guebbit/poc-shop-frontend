---
source: src/modules/tax-rules/components/ExemptionReasonForm.vue
source_sha256: 6290cd4c7bca0e8e86c52a06fe406c4412a94c76e882e574345dcab79c1cafc8
context_sha256: a1ffc903700520db7fb70793fcf15573afbbf1cbdf0b6213498a0ea0ef3f9b84
generated_at: 2026-12-19T11:49:55.609967+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/tax-rules/components/ExemptionReasonForm.vue

## Purpose
A form that adds an exemption reason: the key a product points at, the wording printed on the document, the e-invoice codes (VATEX, Natura), the legal reference and the first day it applies. Per the file's own doc comment, a reason with the same key replaces the older one from that day, and the older one stays in the list.

## Key elements
- **Named component block**: a plain `<script>` exporting `name: 'ExemptionReasonForm'`. This gives the SFC a stable name for devtools and `<KeepAlive>`, which `<script setup>` cannot declare itself.
- **`useStructureFormValidation(...)`**: from `@guebbit/vue-toolkit`. It is initialised with `key`, `vatex`, `text`, `naturaCode` and `legalReference` as empty strings, and `validFrom` set to `todayInput()`. It uses `exemptionReasonFormSchema` and receives the `<form>` ref. It revalidates when `locale` changes. On invalid submit it shows a `generic.fix-errors` toast. It returns `form`, `formErrors`, `showFormErrors`, `handleSubmit` and `applyServerErrors`.
- **`submitForm`**:
  - It runs `handleSubmit`, clears any previous blocking error, then calls `taxRulesStore.addExemptionReason(...)`.
  - It leaves `vatex` out of the payload when it is empty.
  - On success it shows a `tax-country-page.success-add-reason` toast.
  - On failure it calls `applyServerErrors`. If the error maps to no field, it falls back to `reportSubmitError`.
- **`useBlockingError()`**: provides `submitError`, `reportSubmitError` and `clearSubmitError`, used for refusals that name no field.
- **Template**:
  - A `v-card` holding a `novalidate` form with six fields: `reason-key`, `reason-vatex`, `reason-natura`, `reason-text`, `reason-legal` and `reason-valid-from`. The last is a date input with `min` set to today.
  - Each field gets its errors through `fieldErrorProps`, but only when `showFormErrors` is true.
  - The submit button is disabled while `taxRulesStore.loading` is true.
  - An `InlineErrorAlert` shows `submitError`.
  - Test hooks are `data-test` attributes, e.g. `reason-form` and `reason-error`.

## Relationships
- **`src/modules/tax-rules/store.ts`**: `useTaxRulesStore()` supplies `addExemptionReason` (the write) and the `loading` flag.
- **`src/modules/tax-rules/schemas.ts`**: supplies `exemptionReasonFormSchema` for validation and `todayInput()` for the default and minimum `validFrom` date.
- **`src/modules/tax-rules/views/TaxCountryRules.vue`**: the form's i18n keys use the `tax-country-page.*` prefix, which matches that page. The form itself does not import it.
- **`src/infrastructure/utils/logger.ts`** and **`src/modules/account/views/TwoFactorChallenge.vue`**: the file does not import either of them.

## Notes
- The form shows errors only when `showFormErrors` is true, so fields stay clean until a submit attempt.
- Server-side field errors are mapped back onto the fields. Only unmapped errors appear in the inline alert.
- The form does not reset after a successful add.
