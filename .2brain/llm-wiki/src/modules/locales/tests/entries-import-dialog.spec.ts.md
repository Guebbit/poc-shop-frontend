---
source: src/modules/locales/tests/entries-import-dialog.spec.ts
source_sha256: 2dc937974904e2d4ce1e512270f0b82e2c910921e7a1543fb0101d44e50f9344
context_sha256: d67eee0e3c67d6be2b0ea2c92b54c7e50c0d664e77a39aeb864cbe79f7eed709
generated_at: 2026-12-14T11:27:34.524456+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/locales/tests/entries-import-dialog.spec.ts

## Purpose
Vitest unit spec for `EntriesImportDialog.vue`. It checks the dialog's confirmation gate: when a user submits an import, the `import` event is emitted only after the confirmation prompt is accepted. It also checks that invalid input is rejected with an error. The gate lives in the component's own script, not in Vuetify's overlay, so the test stubs `v-dialog` to always render its content.

## Key elements
- `APP`: a `LocaleAppDescriptor` (`demo-be`, kind `LocaleAppKind.backend`) passed in as the only entry in `apps`.
- `VALID_JSON`: a well-formed import payload, `{ generic: { 'error-internal': 'Oops' } }`.
- `mountDialog()`: mounts the component with `modelValue: false`, then sets it to `true`. This is the same transition a real visit makes. The component's `watch(isOpen, ...)` resets `mode` to `merge` and `app` to its default on that transition. It installs the `vuetify` and `i18n` plugins and stubs `VDialog` as `<div><slot /></div>`.
- `fillForm(wrapper, mode)`: sets the `[data-test=import-json] textarea` to `VALID_JSON`, then selects the `merge` or `replace` radio.
- `beforeEach`: sets a fresh active Pinia and loads the `en` locale.
- Test groups:
  - **Replace-mode import**
    - Dismissing the confirmation emits nothing.
    - Accepting it emits one `import` event whose payload matches `{ mode: 'replace', app: 'demo-be' }`.
  - **Duplicate flattened key**
    - A payload of `{ 'a.b': 'x', a: { b: 'y' } }` shows an error containing `a.b` and emits nothing.
  - **Merge-mode import**
    - Submitting queues exactly one dialog whose message contains "colleague's recent edits", and nothing is emitted yet.
    - Accepting it emits one `import` event with `mode: 'merge'`.
    - Dismissing it emits nothing.

## Relationships
- `EntriesImportDialog.vue`: the component under test. The spec drives its form, its `import` emit and its confirmation flow.
- `tests/support/unit/wire-modules.ts`: `wireModulesIntoCore()` runs at import time, before any test.
- `tests/support/unit/mounted-vm.ts`: provides `nextRenderTick(wrapper)`, used to wait for renders after answering the prompt.

## Notes
- The dialog store (`useDialogStore`) runs for real rather than being mocked. The tests answer the confirmation prompt through it and read its `queue` to inspect the pending prompt.
- The `@/i18n` and `@/ui/vuetify` plugins and the `en` locale supply the text that the message and error assertions depend on.
- After accepting, the tests call `nextRenderTick` twice. The in-file comment explains why: `confirm()`'s promise resolves first, then `handleImport`'s own `.then()` emits, and a single `$nextTick()` lands between the two steps.
- In the replace-mode tests, the answer is given inside an extra `Promise.resolve().then(...)`, after submit. The merge-mode tests answer right after checking `queue` and don't use this extra hop.
- Tests are written as promise chains that return the promise, not as `async`/`await`.
- The merge-mode test asserts on the English text "colleague's recent edits", so it depends on the `en` locale.
