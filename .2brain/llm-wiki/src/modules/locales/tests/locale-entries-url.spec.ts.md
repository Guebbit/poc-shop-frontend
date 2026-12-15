---
source: src/modules/locales/tests/locale-entries-url.spec.ts
source_sha256: ffeee00826c814c121fa9e4c94557bb2f9c1094b9e3c1f05dcba597760127053
context_sha256: 3bcbc44add35c9444018baa98fb70cee58d19ca70b7faba74e603287846998f7
generated_at: 2026-12-14T11:28:18.478326+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/locales/tests/locale-entries-url.spec.ts

## Purpose
A Vitest spec that checks the locale entries screen (`LocaleEntries.vue`) takes its state from the URL. A link that names an app filter, a text filter and a page opens the list with those values, and the first read of entries asks for exactly them.

## Key elements
- **`wireModulesIntoCore()`**: called at module load, before the other setup. It is imported from the shared test support.
- **`emptyPage`**: helper that resolves an empty entries page (`items: []`, `totalItems: 0`, `totalPages: 0`).
- **`vi.mock('@api', ...)`**: keeps the real `@api` exports and replaces `listLocaleEntries`, `listAppLocaleEntries`, `listLocales` and `listLocaleApps` with mocks that return empty data. The locales mock returns `default: 'en'` and `fallback: 'en'`.
- **`router`**: a memory-history router with a `/:locale` parent route rendering `RouterView`. Its children come from `collectModuleRoutes(enabledModules)`, so the screen's links resolve against the real route tree.
- **`beforeEach`**: clears mocks, sets up a fresh Pinia, and loads the `en` locale.
- **Test `reads the app, text and page its link names`**:
  1. Pushes `/en/locales/it?app=demo-fe&text=ciao&page=2`.
  2. Mounts `LocaleEntries` with the router, Vuetify and i18n plugins, and `RouterLink` stubbed.
  3. Flushes promises.
  4. Asserts `listAppLocaleEntries` was called with `'it'`, `'demo-fe'` and an object containing `page: 2` and `text: 'ciao'`.

## Relationships
- **`src/modules/locales/views/LocaleEntries.vue`**: the component under test. It is mounted directly, and the test checks which API call it makes for the given query string.
- **`tests/support/unit/wire-modules.ts`**: supplies `wireModulesIntoCore`, which is called once at import time. The test relies on it to register the modules, so the route tree from `collectModuleRoutes(enabledModules)` is usable.

## Notes
- Only the app-filtered read (`listAppLocaleEntries`) is asserted. `listLocaleEntries` is mocked but not checked.
- `expect.objectContaining` is used, so other request fields are not pinned.
- The mount is not unmounted and no router `isReady` is awaited. The test relies on `router.push` resolving and then `flushPromises`.
