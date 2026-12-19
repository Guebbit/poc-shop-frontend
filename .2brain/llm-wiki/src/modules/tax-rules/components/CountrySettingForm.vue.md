---
source: src/modules/tax-rules/components/CountrySettingForm.vue
source_sha256: 039b0595863c763a821f2c9a6033da95f9e0f1722b7adb350fe970b91b491c44
context_sha256: b88b9de305122605046f2c8ca7704d65dc3a25477c1cb43b094aafd972575838
generated_at: 2026-12-19T11:49:42.167248+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/tax-rules/components/CountrySettingForm.vue

## Purpose
A form that adds a country setting in the tax-rules module. The user picks the allowed VAT categories and can optionally add a stamp rule (threshold, amount, Natura codes). The user also sets the date the setting first applies (`validFrom`). It validates the input, sends it through the tax-rules store, and reports success or failure.

## Key elements
- **Named script block**: a plain `<script>` exports `name: 'CountrySettingForm'`. It sits beside `<script setup>`, which can't declare a name itself.
- **`categoryOptions`**: `Object.values(VatCategory)`, rendered as one checkbox per category. Labels come from `tax-rules-categories.<category>`.
- **`useStructureFormValidation(...)`** (from `@guebbit/vue-toolkit`): holds the form state and validates it with `countrySettingFormSchema`.
  - Form fields: `allowedCategories`, `stampThreshold`, `stampAmount`, `stampNaturaCodes`, and `validFrom`, which defaults to `todayInput()`.
  - Options: `formElement`, `revalidateOn: locale` (so errors re-validate on a locale change), and an `onInvalid` toast (`generic.fix-errors`).
  - Returns `form`, `formErrors`, `showFormErrors`, `handleSubmit` and `applyServerErrors`.
- **`submitForm`**: runs `handleSubmit`. The handler clears any previous blocking error, then calls `taxRulesStore.addCountrySetting(...)`.
  - The `stamp` object is included only when `stampThreshold` is non-empty.
  - Natura codes are parsed with `naturaCodesOf(...)`.
  - On success it shows a `tax-country-page.success-add-setting` toast.
  - On failure it calls `applyServerErrors`. If the error can't be mapped to a field, `onUnmapped` calls `reportSubmitError`.
- **`useBlockingError()`**: provides `submitError`, `reportSubmitError` and `clearSubmitError`. It drives the `InlineErrorAlert` for refusals that name no field.
- **Template**:
  - The checkbox fieldset has its own `role="alert"` error paragraph.
  - Text fields use `fieldErrorProps(...)`, and errors show only when `showFormErrors` is true.
  - The `validFrom` date input has `min` set to today.
  - The submit button is disabled while `taxRulesStore.loading` is true.
  - Elements carry `data-test` attributes (`setting-form`, `setting-submit`, `setting-error` and others).

## Relationships
- **`src/modules/tax-rules/store.ts`**: `useTaxRulesStore().addCountrySetting` performs the write. Its `loading` flag disables the submit button.
- **`src/modules/tax-rules/schemas.ts`**: supplies `countrySettingFormSchema` for validation, `naturaCodesOf` to parse the codes string, and `todayInput` for the default and minimum date.
- **`src/modules/tax-rules/enums.ts`**: `VatCategory` defines the checkbox options. The values are cast to `VatCategory[]` on submit.
- **`src/modules/tax-rules/views/TaxCountryRules.vue`** is a graph neighbor, and the `tax-country-page.*` i18n keys suggest this form belongs to that page. The file itself never references the view.
- `src/infrastructure/utils/logger.ts` and `src/modules/account/views/TwoFactorChallenge.vue` are graph neighbors, but this file doesn't import or use either.

## Notes
- The stamp is all or nothing, and the schema decides which field is wrong. This component only sends `stamp` when `stampThreshold` is filled.
- `allowedCategories` is cast with `as` on the assumption that the checkboxes only hold valid `VatCategory` values.
