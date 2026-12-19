---
source: src/modules/account/tests/terms-page.spec.ts
generated_at: 2026-12-19T11:15:56.766598+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/tests/terms-page.spec.ts

## Purpose
Vitest unit spec for the `TermsPage` view. It checks that the page shows the Terms version the config reports, renders the operator block only when a module contributes one, opens with the missing-text box, and lists module contributions to `terms-sections` inside that box.

## Key elements
- **`vi.mock('@/infrastructure/config.ts')`**: replaces the config module. `publicConfig` becomes a plain `ref()`, and `loadConfig` and `resetConfig` become mocks.
- **`answerConfig(answer)`**: sets `publicConfig.value` to a `configAnswer(...)` result, or to `undefined`. It casts `publicConfig` to `Ref<unknown>`, because the real one is a readonly view of the same shape.
- **`beforeEach`**: resets the config to `undefined` and awaits `loadLocale('en')`.
- **Tests in `describe('TermsPage')`**:
  - With `termsVersion: '2026-10'`, `[data-test="terms-version"]` reads `Version 2026-10`.
  - Before the config has loaded, `terms-version` is not rendered.
  - `[data-test="operator-block"]` appears only when the `operator-identity` slot has a component. It is absent without one.
  - `legal-placeholder` (the missing-text box) comes before `operator-block` in the HTML. `terms-accessibility` does not exist.
  - Components in the `terms-sections` slot render as `li` items, in order (`from-a`, then `from-b`), inside `[data-test="legal-missing"] [data-test="terms-checklist"]`. With no contributions there is no `terms-checklist`.

## Relationships
- **`src/modules/account/views/TermsPage.vue`**: the component under test. It is mounted with the `vuetify` and `i18n` plugins.
- **`tests/support/unit/config-answer.ts`**: supplies `configAnswer`, which builds a fake `GET /config` answer (here with a `termsVersion` override).

## Notes
- `StaticPageLinks` is stubbed in every mount.
- The config module and the slot registry key are imported from `@/infrastructure/config.ts` and `@/kernel/slots.ts` (`SLOTS_KEY`). Slot contributions are passed as `provide: { [SLOTS_KEY as symbol]: { ... } }`. The slot names used are `operator-identity` and `terms-sections`.
- Some tests return `flushPromises()` and assert in the `then`. Others assert synchronously right after `mount`.
