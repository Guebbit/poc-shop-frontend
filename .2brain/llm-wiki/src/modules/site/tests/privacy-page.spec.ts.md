---
source: src/modules/site/tests/privacy-page.spec.ts
source_sha256: f598b57f1d49ead28e9adaba4a4121be1c8addb8795c2d277987378f8ca0cd8b
context_sha256: 37ce13af2d4246f29aef6c0401a35149ef19d7f0caea6a87bda0018a957539d1
generated_at: 2026-12-14T12:48:32.264478+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/site/tests/privacy-page.spec.ts

## Purpose
Vitest + Vue Test Utils spec for the `PrivacyPage` view. It checks that the page opens with the missing-text box and its checklist of what still needs writing, followed by the operator identity block (the controller named under GDPR Art. 13(1)(a)). It also checks that modules can add checklist items and that the page is localized.

## Key elements
- **`vi.mock('@/infrastructure/config.ts')`** replaces `publicConfig` with a plain `ref()`. It also stubs `loadConfig` and `resetConfig`.
- **`beforeEach` / `afterEach`** reset `publicConfig` to `undefined` and load the `en` locale. After each test they set the i18n locale back to `en`.
- **`describe('PrivacyPage')`** has three tests:
  - The operator's `legalName` appears in `[data-test="operator-identity"]` once the config has loaded.
  - `[data-test="legal-placeholder"]` comes before `[data-test="operator-identity"]` in the HTML, and there is no `[data-test="privacy-scope"]` element.
  - With `operator: undefined`, the placeholder box stays and the operator block is absent.
- **`mountPage(slots = {})`** is a helper that sets `publicConfig` to `configAnswer()` and mounts `PrivacyPage`. It provides `slots` under `SLOTS_KEY` and stubs `StaticPageLinks` and `BrowserStorageTable`.
- **`describe('PrivacyPage checklist')`** has three tests:
  - With no module present, `[data-test="legal-missing"]` holds exactly three `legal-checklist-item` entries. They cover the right to complain to the data-protection authority, the usage statistics the consent banner asks about, and the crash reports sent from the browser. Each item contains "[Legal text needed] Describe" and "Lorem ipsum".
  - Items contributed through the `privacy-sections` slot are appended after those three in `[data-test="privacy-checklist"]`. With no contributions the list has three `li` items.
  - After `loadLocale('it')` and setting the locale to `it`, the checklist text contains "Testo legale necessario".

## Relationships
- **`src/modules/site/views/PrivacyPage.vue`** is the component under test. The spec relies on its `data-test` hooks, the `privacy-sections` slot, and the `SLOTS_KEY` injection.
- **`tests/support/unit/config-answer.ts`** provides `configAnswer()`. It builds a full public-config answer, and its `operator` field can be overridden.
- The spec also imports `publicConfig` (mocked), `i18n` and `loadLocale`, `SLOTS_KEY` and `Slots`, and the `vuetify` plugin from `@/` aliases.

## Notes
- `publicConfig` is cast to `Ref<unknown>` because the real export is typed readonly and the mock is a plain ref.
- `configAnswer` fills in a default operator when none is given. The "no operator" test therefore spreads the result and sets `operator: undefined`.
- The ordering test asserts that both `indexOf` results are `>= 0` first, because a missing element would give `-1` and wrongly pass as "before".
- `mountPage` is declared after the first `describe` block as a `const` arrow function. It is only used inside the second `describe`.
