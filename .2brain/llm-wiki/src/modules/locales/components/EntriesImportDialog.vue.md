---
source: src/modules/locales/components/EntriesImportDialog.vue
source_sha256: 89320dea1c9e259e64df4214acb2e4d1ae919c62aa686048db200fc7deaf98be
context_sha256: 744d5e743b0cc7bd622c66dfa0720641812442b4ca52fad80a641b8fafd68836
generated_at: 2026-12-14T11:22:36.087896+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/locales/components/EntriesImportDialog.vue

## Purpose
A dialog that lets a translator import locale entries by uploading or pasting a nested JSON dictionary (the shape of `src/locales/*.json`). It parses and flattens the JSON, previews the row count, and emits the flat rows upward on submit. The dialog writes nothing itself; the parent performs the import.

## Key elements
- **Props**: `apps` (`LocaleAppDescriptor[]`, the select's options), `initialApp` (preselected app), `saving` (disables submit while the parent's save is in flight).
- **`v-model`** (`isOpen`): `defineModel<boolean>` controls open state.
- **Emit `import`**: payload `{ mode: 'merge' | 'replace'; app: string; entries: DictionaryRow[] }`.
- **Slot `error`**: rendered above the buttons. The parent puts its own `InlineErrorAlert` here for import failures that happen after the JSON parsed cleanly (a rejected batch or a transport failure).
- **Local state**: `app`, `mode` (default `merge`) and `rawJson`. A watcher on `isOpen` resets all three each time the dialog opens. `app` resets to `initialApp`, falling back to the first app's id.
- **`handleFile`**: reads a picked file's text into `rawJson`, so file and paste land in the same place.
- **`parsed`** (computed): returns `{}` for blank input. Otherwise it returns an error or the entries. Errors are:
  - not a plain object (`entries-import.error-parse`)
  - no rows (`entries-import.error-empty`)
  - a duplicate key after trimming (`entries-import.error-duplicate`)

  It uses `parseJsonSafe`, `flattenDictionary` and `findDuplicateKey`.
- **`parsedEntries` / `parseError`**: derived from `parsed`. They drive the preview line, the error paragraph and the submit's disabled state.
- **`handleImport`**: opens a confirmation through `useDialogStore().confirm` (error colour, with the message chosen per mode: `entries-import.confirm-merge` or `-replace`). It emits `import` only if the user accepts.

## Relationships
- **`src/modules/locales/dictionaries.ts`**: supplies `flattenDictionary`, `findDuplicateKey` and the `DictionaryRow` type.
- **`src/modules/locales/views/LocaleEntries.vue`**: the parent view that supplies `apps`, `initialApp` and `saving`. It listens for `import` and can fill the `error` slot.
- **`src/modules/locales/tests/entries-import-dialog.spec.ts`**: tests this component. It is likely to use the `data-test` hooks (`entries-import`, `import-file`, `import-json`, `import-error`, `import-app`, `import-mode`, `import-preview`, `import-submit`).
- **`src/modules/locales/index.ts`**: the module's entry point, listed as a neighbour. This file shows no direct interaction with it.
- **Shared UI and infrastructure**: `DialogShell`, `useDialogStore`, `parseJsonSafe` and vue-i18n.

## Notes
- It deliberately does not use `useStructureFormValidation`, unlike the neighbouring form dialogs. The useful result is the parsed rows, not per-field errors.
- The parse error is linked by `aria-describedby` and `aria-invalid` from both the file input and the textarea. It is shown with `role="alert"`.
- The `replace` mode makes the app exactly what is sent, so anything not sent is deleted. A per-mode confirmation is required because no `If-Match` guards the import, so a colleague's recent edits can be overwritten.
- The duplicate check exists because the API takes a key-to-text map. A key such as `"a.b"` beside `{ a: { b } }` would silently keep only one of the texts.
- Submit is disabled while `saving` is true, so Enter or a second click cannot send the write twice.
