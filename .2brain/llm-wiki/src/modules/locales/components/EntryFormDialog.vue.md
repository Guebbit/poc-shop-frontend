---
source: src/modules/locales/components/EntryFormDialog.vue
source_sha256: 5b5c7de4ca35e91a9b7b6988d3c438120d66f32fd8f2c53665c0829f9ba22303
context_sha256: c853b352bb72f7ff745bacabcac48d5101af5ba5a43474590219fdf9d1bf9315
generated_at: 2026-12-14T11:22:51.291508+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/locales/components/EntryFormDialog.vue

## Purpose
A dialog with a schema-validated form for adding one locale entry (app, key, value). It resets its fields each time it opens and emits the validated fields upward through `save`. It does no store access or save error handling of its own. Existing entries never come back through it, because a stored entry's key is immutable and its value edits inline in the table.

## Key elements
- **Props**
  - `apps: LocaleAppDescriptor[]` holds the apps from the API registry and fills the select.
  - `initialApp?` is the app preselected on open.
  - `saving?` is true while the parent's save is in flight. It disables and shows loading on the submit button, so a second click or Enter can't send the write twice.
- **`v-model`** (`defineModel<boolean>`, required) controls whether the dialog is open.
- **Emit `save`** carries `{ app, key, value }`.
- **`error` slot** sits above the buttons. The parent puts its `InlineErrorAlert` there for save failures that happen after this form validated clean, such as a duplicate key or a transport failure.
- **`defaultApp`** is `initialApp`, else the first app in `apps`, else `''`.
- **`useStructureFormValidation`** (from `@guebbit/vue-toolkit`) provides `form`, `formErrors`, `showFormErrors`, `handleSubmit`, `setForm` and `applyServerErrors`. It validates against `localesEntrySchema`, revalidates when the i18n `locale` changes, and on invalid input shows a `generic.fix-errors` toast through `useNotificationsStore().addMessage`.
- **Open watcher** calls `setForm({ app: defaultApp, key: '', value: '' })` each time `isOpen` becomes true.
- **`appOptions`** maps apps to `{ value: id, title: "label (id)" }`.
- **`handleSave`** runs `handleSubmit` and emits `save` when validation passes.
- **`defineExpose({ applyServerErrors })`** lets the parent put a server refusal that names a field, such as a duplicate `key`, onto that field. The parent blocks the dialog only when that call returns false.
- **Template** wraps a `v-card` in `DialogShell` with `DIALOG_MAX_WIDTH.wide`. It holds a `v-select`, a `v-text-field` for the key (mono font, persistent hint) and an auto-growing `v-textarea` for the value. Field errors go through `fieldErrorProps`. Test hooks are `data-test` attributes: `entry-form`, `entry-app`, `entry-key`, `entry-value` and `entry-save`.

## Relationships
- `src/modules/locales/schemas.ts` supplies `localesEntrySchema`, the validation schema.
- `src/modules/locales/views/LocaleEntries.vue` is the likely parent. The props, `save` event, `error` slot and exposed `applyServerErrors` all exist for a parent to use.
- `src/modules/locales/tests/form-dialogs.spec.ts` is the test file for this component.
- `DialogShell`, `DIALOG_MAX_WIDTH` and `fieldErrorProps` come from the shared `@/ui` layer.
- `LocaleAppDescriptor` comes from `@types`.

## Notes
- The form is reset on open, not on mount. The dialog is one instance that the page reuses, so old values must not leak into the next add.
- The submit button is never disabled on validity. It is disabled only while `saving`. A button that can't be pressed explains nothing, so `handleSubmit` shows the messages instead.
- The key field's hint (`entry-form.hint-key`) is always visible because of `persistent-hint`.
