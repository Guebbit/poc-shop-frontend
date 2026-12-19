---
source: src/modules/site/tests/legal-page.spec.ts
source_sha256: 3551a49a91d80ceaff5b3abd46af02e72cd2e0dc3e505ba8044ddc03b8d26c8f
context_sha256: 2b4ca822961c256e299cb9d2fbb49d879c3c4f5a3dcfb8e93c3723c05f536410
generated_at: 2026-12-19T11:45:22.087311+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/site/tests/legal-page.spec.ts

## Purpose
Vitest component spec for `LegalPage`, the Legal notice page. It checks that the page shows the operator's identity once the backend config has one, shows the red missing-text box when the config has no operator, and shows neither before the config is known.

## Key elements
- **`vi.mock('@/infrastructure/config.ts')`**: replaces the config module with a plain `ref()` for `publicConfig`, plus `loadConfig` (a `vi.fn` that resolves) and `resetConfig` (a `vi.fn`).
- **`mountPage(answer)`**: sets `publicConfig.value` to the given answer (`undefined` means "not loaded yet") and mounts `LegalPage` with the Vuetify and i18n plugins. It stubs `StaticPageLinks`, awaits `flushPromises()`, and returns the wrapper. A single `Ref<unknown>` cast bridges the readonly type of `publicConfig`.
- **`beforeEach`**: calls `loadLocale('en')`, so the tests run against English text.
- **Tests** (all selected by `data-test` attributes):
  - No operator: `legal-placeholder` exists and `operator-identity` does not.
  - Operator with `legalName: 'Example S.r.l.'`: `operator-identity` contains that name and `legal-placeholder` is absent.
  - Config `undefined`: neither element exists.

## Relationships
- **`src/modules/site/views/LegalPage.vue`**: the component under test. The spec relies on its `legal-placeholder` and `operator-identity` test hooks.
- **`tests/support/unit/config-answer.ts`**: supplies `configAnswer()`, which builds a config answer with defaults and accepts overrides.

## Notes
- `configAnswer()` fills in a default operator when none is given. The "no operator" case therefore spreads `{ ...configAnswer(), operator: undefined }` to remove it.
- The `StaticPageLinks` child component is stubbed, so the tests don't cover it.
- The config module, `@/i18n` and `@/ui/vuetify` are imported through the `@` alias. The config module is mocked, while i18n and Vuetify are the real plugins.
