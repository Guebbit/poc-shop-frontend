---
source: src/modules/locales/tests/confirm-once.spec.ts
source_sha256: 55d56adb763be97dbbfaf4aa3b9b3ca3c86f4c86523926bc98a6b9fb96bb91c4
context_sha256: 3d1999f6173dda749c4d6434d458fed6d833918f3d1dba3d2c07e99435b41929
generated_at: 2026-12-14T11:26:05.578089+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/locales/tests/confirm-once.spec.ts

## Purpose
A Vitest spec that checks the locale admin lists don't ask twice or delete twice when the user presses a delete button twice before the first confirmation resolves. It covers the two screens that confirm before deleting: the languages list and the entries list for one language.

## Key elements
- **`ENTRY`**: fixture locale entry (`locale-entry-1`, locale `es`, app `demo-fe`, key `generic.search`).
- **`SPANISH`**: fixture `Language` with `delete: true` in its `actions`.
- **`responses`**: map of `METHOD /url` to canned payloads for the mocked transport. It covers the entries list, the language, its messages, and the entry `DELETE`.
- **`vi.mock('@/infrastructure/http')`**: replaces `orvalMutator` with a mock. The mock looks up `responses` and returns the result through `parseOrvalFixture`.
- **`router`**: a memory-history router. It mounts `collectModuleRoutes(enabledModules)` under `/:locale`, so links in the views resolve.
- **`beforeEach`**: sets a fresh Pinia, clears `orvalMutator` call history, and awaits `loadLocale('en')`.
- **Test "deletes a language once"**:
  - Mounts `LocalesList` with `store.capabilities = [SPANISH]` and `fetchLanguages` and `fetchApps` stubbed.
  - Stubs `removeLanguage` and `useDialogStore().confirm` (resolves `true`).
  - Fires two simultaneous clicks on `[data-test=row-delete]`.
  - Expects `confirm` and `removeLanguage` to each be called once.
- **Test "deletes an entry once"**:
  - Navigates to `/en/locales/es` and mounts `LocaleEntries`.
  - Fires two clicks on `[data-test=entry-delete]`.
  - Expects `confirm` to be called once and exactly one `DELETE` call to reach `orvalMutator`.

## Relationships
- `src/modules/locales/store.ts`: `useLocalesStore` supplies `capabilities`, and its `fetchLanguages`, `fetchApps` and `removeLanguage` actions are spied on.
- `src/modules/locales/views/LocalesList.vue` and `src/modules/locales/views/LocaleEntries.vue`: the components under test. They are located through `data-test` attributes `row-delete` and `entry-delete`.
- `tests/support/unit/wire-modules.ts`: `wireModulesIntoCore()` is called at import time to wire modules into the core.
- `tests/support/unit/orval-fixture-schema.ts`: `parseOrvalFixture` parses the mocked responses by method and URL.
- Also uses the dialog store, `i18n` and `loadLocale`, and `vuetify`, which are imported through `@/` aliases.

## Notes
- The language test stubs the store action, so it only verifies the view's guard. The entry test lets the real store run and counts the HTTP `DELETE` calls.
- Both tests use `Promise.all` over two `trigger('click')` calls to simulate the second press landing before the first confirmation settles.
