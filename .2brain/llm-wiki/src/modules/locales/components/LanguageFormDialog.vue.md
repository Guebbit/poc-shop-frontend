---
source: src/modules/locales/components/LanguageFormDialog.vue
source_sha256: bc293803c85a7d00ce4054bd3eebb20b87f7373837e7217c20c45cbf7c407686
context_sha256: ee76ac63562534ac6ed2851958b3d5692e7aa518b47b919393774709fe252139
generated_at: 2026-12-14T11:23:07.477427+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/locales/components/LanguageFormDialog.vue

## Purpose
A single create-or-edit dialog for one language. It runs a schema-validated form through `useStructureFormValidation`. It switches between a create schema and an edit schema depending on whether a `language` prop is passed. It resets its fields on every open and emits the saved fields to the parent. It does not handle save errors itself. Two parents share it, and each supplies its own error state through a slot.

## Key elements
- **Props**
  - `language?` is the language being edited. If it is absent, the dialog creates one.
  - `saving?` disables and shows loading on the submit button while the parent's save is in flight.
- **`v-model` (`isOpen`)** is a required boolean. The parent owns the open state.
- **Emit `save`** carries `{ tag, name, nativeName, direction, active }`. `tag` only matters on create.
- **`isEdit`** is a computed flag that is true when `language` is defined.
- **Form setup**
  - `useStructureFormValidation` is given defaults `{tag:'', name:'', nativeName:'', direction:'ltr', active:true}`.
  - The schema is `localesLanguageEditSchema` when editing and `localesLanguageSchema` when creating.
  - It revalidates when the i18n `locale` changes.
  - On invalid input it shows a toast with `generic.fix-errors`.
- **`watch(isOpen)`** calls `setForm` from `props.language`, or from the defaults, each time the dialog opens.
- **`directionOptions`** offers `ltr` and `rtl`, with titles from i18n.
- **`handleSave`** calls `handleSubmit`, which emits `save` only if validation passes.
- **`defineExpose({ applyServerErrors })`** lets the parent put a server refusal on a specific field.
- **Template**
  - It renders inside `DialogShell`, which provides `titleId`. The max width is `DIALOG_MAX_WIDTH.form`.
  - Fields are tag, name, native name, a direction select, and an active switch.
  - Field errors are bound with `fieldErrorProps`, and only when `showFormErrors` is true.
  - The `error` slot sits above the buttons.
  - `data-test` hooks: `language-form`, `language-tag`, `language-name`, `language-native-name`, `language-active`, `language-save`.

## Relationships
- `src/modules/locales/schemas.ts` supplies `localesLanguageSchema` and `localesLanguageEditSchema`.
- `src/modules/locales/views/LocalesList.vue` uses this dialog for row edits. `src/modules/locales/views/LocalesDictionary.vue` uses it to add a language. Each fills the `error` slot with its own `InlineErrorAlert`, controls `v-model` and `saving`, and handles `save`.
- `src/modules/locales/tests/form-dialogs.spec.ts` covers the dialog, presumably through the `data-test` hooks.
- It imports `DialogShell`, `DIALOG_MAX_WIDTH`, `fieldErrorProps`, the `Language` and `LocaleDirection` types, and `useNotificationsStore` and `useStructureFormValidation` from `@guebbit/vue-toolkit`.

## Notes
- **Tag handling:** the tag field is disabled on edit because every entry references it and the API keeps it immutable. Create and edit use two separate schemas rather than one with a conditional rule.
- **Active switch:** it only appears on create. An existing language is activated or deactivated by its own buttons on the board (`POST …/activate`, `…/deactivate`).
- **Reset on open:** the form refills on each open, not on mount. The dialog is one reused instance, so old values must not carry into a new create.
- **Submit button:** it is never disabled on validity, only while `saving`. `handleSubmit` shows the error messages instead.
- **Server errors:** the parent calls `applyServerErrors` on the exposed ref. The parent blocks the dialog only when that call returns false.
