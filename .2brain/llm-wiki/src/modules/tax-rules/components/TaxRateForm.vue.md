---
source: src/modules/tax-rules/components/TaxRateForm.vue
source_sha256: db13f07e7156a72de6513b6afcca15d98b1012fbcbb39d5b6f8bf72656811083
context_sha256: f0373d9519b8d4a3d7176490ef4e791233afb7c78c8b55235d4c2e1e56e8286e
generated_at: 2026-12-19T11:50:16.809926+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/tax-rules/components/TaxRateForm.vue

## Purpose
A form card for adding a tax rate: the staff member picks a tax class, types a rate in percent, and chooses the first day it applies. Entries are never edited afterwards, so the card shows a note (`tax-rates-page.form-note`) saying so before the user presses Add.

## Key elements
- **Named script block**: a plain `<script>` exporting `name: 'TaxRateForm'`, since `<script setup>` cannot declare a component name.
- **`classOptions`**: select options built from `Object.values(RatedTaxClass)`, with titles translated from `tax-rules-classes.<value>`.
- **`useStructureFormValidation(...)`**: from `@guebbit/vue-toolkit`. It holds the form state (`taxClass: ''`, `ratePercent: ''`, `validFrom: todayInput()`) and validates it against `taxRateFormSchema`. It receives the `formElement` ref and re-validates when `locale` changes. `onInvalid` toasts `generic.fix-errors`. It supplies `form`, `formErrors`, `showFormErrors`, `handleSubmit` and `applyServerErrors`.
- **`useBlockingError()`**: provides `submitError`, `reportSubmitError` and `clearSubmitError` for errors that name no field, such as a lost session or a fault. They show in an `InlineErrorAlert` inside the form.
- **`submitForm`**: runs `handleSubmit`, clears any earlier submit error, then calls `taxRulesStore.addRate({ taxClass, rate: percentOf(ratePercent) / 100, validFrom })`. On success it toasts `tax-rates-page.success-add`. On failure it calls `applyServerErrors`, and only falls back to `reportSubmitError` when the error maps to no field.
- **Template**: a `v-card` containing a `novalidate` form with three fields and a submit button.
  - Fields: a `v-select` for the class, a text field with `%` suffix and `inputmode="decimal"` for the rate, and a date field with `:min` set to today for the start date.
  - Errors: each field gets `fieldErrorProps(...)`, which is fed the field's errors only when `showFormErrors` is true.
  - Button: the submit button is disabled while `taxRulesStore.loading` is true.
  - Test hooks: `data-test` attributes are `rate-form`, `rate-class`, `rate-percent`, `rate-valid-from`, `rate-submit` and `rate-error`.

## Relationships
- `src/modules/tax-rules/store.ts`: `useTaxRulesStore()` supplies `addRate` (the write) and the `loading` flag that disables the button.
- `src/modules/tax-rules/enums.ts`: `RatedTaxClass` supplies the class options and the type the submitted `taxClass` is cast to.
- `src/modules/tax-rules/schemas.ts`: supplies `taxRateFormSchema` (validation), `percentOf` (parses the typed percent) and `todayInput` (the default and minimum date).
- `src/modules/tax-rules/views/TaxRates.vue`: the page this form belongs to. It uses the `tax-rates-page.*` i18n keys, which suggests the page hosts the form, but the hosting is not visible in this file.
- `src/infrastructure/utils/logger.ts` and `src/modules/account/views/TwoFactorChallenge.vue`: they are graph neighbors, but this file shows no direct interaction with either.
- Other imports: `useBlockingError`, `InlineErrorAlert` and `fieldErrorProps` from shared infrastructure and UI, plus `useNotificationsStore` from the toolkit.

## Notes
- The user types the rate as a percent and the component divides by 100 before sending, so `22` becomes `0.22`.
- `taxClass as RatedTaxClass` is a cast. The select only offers rated classes, and the schema refuses an empty value before submit.
- Field errors and the blocking alert are separate. Server errors that map to fields appear on the fields, and only unmapped ones appear in the alert.
