---
source: src/modules/site/tests/legal-page.spec.ts
generated_at: 2026-12-14T12:48:12.622454+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/site/tests/legal-page.spec.ts

## Purpose
Vitest spec for the `LegalPage` view (the Legal notice). It checks three states: the operator's identity block once the backend config has an operator, a red missing-text box when it has none, and neither element while the config is not yet known.

## Key elements
- **Config mock**: `vi.mock('@/infrastructure/config.ts')` replaces the module with a plain `ref()` for `publicConfig`, plus `loadConfig` (resolves immediately) and `resetConfig` (a `vi.fn()`).
- **`mountPage(answer)`**: sets `publicConfig.value` to `answer` (`undefined` means not loaded). It mounts `LegalPage` with the `vuetify` and `i18n` plugins and `StaticPageLinks` stubbed. It then awaits `flushPromises()` and returns the wrapper. A single `Ref<unknown>` cast bridges the readonly type.
- **`beforeEach`**: calls `loadLocale('en')`, so the tests run in English.
- **Tests** (`describe('LegalPage')`), all asserting through `data-test` selectors:
  - No operator (`{ ...configAnswer(), operator: undefined }`): `legal-placeholder` exists and `operator-identity` does not.
  - Operator with `legalName: 'Example S.r.l.'`: `operator-identity` contains that name and `legal-placeholder` is absent.
  - Config `undefined`: neither element is rendered.

## Relationships
- **`src/modules/site/views/LegalPage.vue`**: the component under test. The spec relies on its `legal-placeholder` and `operator-identity` test hooks.
- **`tests/support/unit/config-answer.ts`**: supplies `configAnswer(overrides?)`, which builds a full public-config answer. The spec uses it to produce the config values, including the default `operator`.

## Notes
- `configAnswer` fills in a default operator when none is given. The "no operator" case therefore spreads the result and sets `operator: undefined` explicitly, rather than passing an override.
- `StaticPageLinks` is stubbed, so the shared page links are not rendered or tested here.
