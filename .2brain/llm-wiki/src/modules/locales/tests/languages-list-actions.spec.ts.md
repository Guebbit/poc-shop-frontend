---
source: src/modules/locales/tests/languages-list-actions.spec.ts
source_sha256: 4ee397d46e24a1bfecba81947741b91ae36d4fd8b2940568af49f4f9fde7786f
context_sha256: adf99d5c20be37bbbf36ba8ccc123288fc46a57e33a0f03eb09efaaf08f78db0
generated_at: 2026-12-14T11:28:01.635680+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/locales/tests/languages-list-actions.spec.ts

## Purpose
Vitest component spec for the languages board (`LocalesList.vue`). It checks that each row control is rendered exactly when the server's per-language `actions` flag is true. It also checks that activating, deactivating and deleting are separate calls, and that the board handles failed loads and a 412 on edit.

## Key elements
- `language(tag, active, actions)`: builds a `Language` fixture. All `actions` flags default to `false` and are overridden by the partial passed in.
- `router`: a memory-history router whose routes are `collectModuleRoutes(enabledModules)` under `/:locale`, so links in the board resolve.
- `mountBoard(rows)`: sets `store.capabilities = rows`, stubs `fetchLanguages` and `fetchApps`, mounts `LocalesList` with router, vuetify and i18n, and returns `{ wrapper, store }`.
- `control(wrapper, tag, hook)`: finds `[data-language=<tag>] [data-test=<hook>]`.
- `mountFailing()`: mounts with nothing loaded. The first `fetchLanguages` call rejects, and later calls populate an `it` row.
- Test groups:
  - **Flags:** `row-edit`, `row-activate`, `row-deactivate` and `row-delete` appear only when their flag is true.
  - **Switching:** clicking deactivate calls `deactivateLanguage('es')` once and never calls `removeLanguage`. Delete asks the dialog store's `confirm` first, then calls `removeLanguage`.
  - **Deleting a live language:** Delete is shown on an active row. The confirm message contains "is live" and the confirm label is "Delete language".
  - **Editing:** opening the form calls `fetchLanguage('es')`. A 412 on `editLanguage` (built with `aProblem`) shows `language-reload-latest`, and clicking it re-reads the language, so `fetchLanguage` has been called twice.
  - **Failed load:** a failed first load shows `locales-load-failed`, and `locales-load-retry` re-calls both `fetchLanguages` and `fetchApps`. If rows are already in the store, a failed languages read shows no panel. A failed apps read alone also shows no panel.

## Relationships
- `src/modules/locales/views/LocalesList.vue`: the component under test, mounted in every case.
- `src/modules/locales/store.ts`: `useLocalesStore` supplies `capabilities` and the spied actions (`fetchLanguages`, `fetchApps`, `fetchLanguage`, `editLanguage`, `deactivateLanguage`, `removeLanguage`).
- `tests/support/unit/wire-modules.ts`: `wireModulesIntoCore()` is called at import time to wire the modules into the core.
- `tests/support/unit/fixtures.ts`: `aProblem` builds the 412 rejection.
- The other listed neighbors (`locale-overrides.ts`, `use-dictionary-cell-editor.ts`, `fr12-keyboard-only-purchase.cy.ts`, `design-capture.ts`) are not imported or used here.

## Notes
- `beforeEach` creates a fresh Pinia and awaits `loadLocale('en')`. The "is live" and "Delete language" assertions depend on the English text.
- The edit test reads the dialog form and the reload button from `document`, not from the wrapper.
