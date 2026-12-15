---
source: src/modules/locales/tests/form-dialogs.spec.ts
source_sha256: 11de7c1c904f0cf213540f96ec953987c376bf6d737c1ec29a9c35305d3e2cf0
context_sha256: 438efe12ab43bc0a65958a707fd728f00bfb3bc9152d6444a03895d05f077ad2
generated_at: 2026-12-14T11:27:47.218721+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/locales/tests/form-dialogs.spec.ts

## Purpose
Vitest component tests for the two locale form dialogs, `EntryFormDialog` and `LanguageFormDialog`, in the case where the parent owns the write. They check that the submit button is disabled while the parent is saving, so a second click or Enter can't send the write twice. They also check that a server refusal naming a field is shown on that field through the dialog's exposed `applyServerErrors`.

## Key elements
- `wireModulesIntoCore()`: called at module load, before any test runs.
- `DUPLICATE_KEY`: a 422 problem built with `aProblem`. It holds one `VALIDATION_ERROR`, "Key already exists", with `field: 'key'`.
- `GLOBAL`: mount options shared by all tests. They use the real `vuetify` and `i18n` plugins and stub `VDialog` as a plain `<div><slot /></div>`, so the content renders whether or not the dialog is open.
- `beforeEach`: sets a fresh Pinia and loads the `en` locale.
- `mountEntryDialog(saving)`: mounts `EntryFormDialog` open, with a single `demo-be` backend app (`LocaleAppKind.backend`).
- `EntryFormDialog` tests:
  - `[data-test=entry-save]` is disabled when `saving` is true.
  - `[data-test=entry-save]` is not disabled when `saving` is false.
  - After `applyServerErrors(DUPLICATE_KEY)` returns `true` and Vue re-renders, `[data-test=entry-key]` contains "Key already exists".
- `LanguageFormDialog` tests:
  - `[data-test=language-save]` is disabled when `saving` is true.
  - `[data-test=language-active]` (the active switch) exists on create, with no `language` prop, and is absent on edit, where a `language` object (tag `es`) is passed.

## Relationships
- `src/modules/locales/components/EntryFormDialog.vue` and `src/modules/locales/components/LanguageFormDialog.vue` are the components under test. The tests rely on their `data-test` hooks and on `EntryFormDialog` exposing `applyServerErrors`.
- `tests/support/stub.ts`: `asStub` casts the mounted component instance to a type that includes `applyServerErrors`.
- `tests/support/unit/wire-modules.ts`: `wireModulesIntoCore` sets up module wiring for the unit tests.
- `tests/support/unit/fixtures.ts`: `aProblem` builds the server-refusal fixture.
- It also imports `@/i18n` (`i18n`, `loadLocale`), `@/ui/vuetify` and `LocaleAppKind` from `@api`.

## Notes
- The create-versus-edit switch test reflects that `active` was removed from the PUT/PATCH bodies. A new language picks its initial state in the dialog, and an existing one is switched by its own buttons on the board.
- The tests only cover `applyServerErrors` on `EntryFormDialog`. `LanguageFormDialog` is not tested for field errors here.
