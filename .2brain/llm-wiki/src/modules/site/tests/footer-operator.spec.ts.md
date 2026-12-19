---
source: src/modules/site/tests/footer-operator.spec.ts
source_sha256: 179544909945bbd44ea10c6af95fc1812a3f2d0b0e31039ba67a572c20c60677
context_sha256: 689793b5ea8f72c7f8140f220add4fb45e82819ad9b7802ee52a93a9765fefd2
generated_at: 2026-12-19T11:45:12.103496+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/site/tests/footer-operator.spec.ts

## Purpose
Vitest unit spec for the `FooterOperator` component. It covers the footer's operator line (e-Commerce Directive Art. 5). The line draws nothing until `GET /config` has answered. After that it shows the legal name, plus the VAT number when the operator has one.

## Key elements
- **`vi.mock('@/infrastructure/config.ts')`** replaces the config module with a plain `publicConfig` ref, a `loadConfig` mock that resolves immediately, and a `resetConfig` mock.
- **`answerConfig(answer)`** sets `publicConfig.value`. A single cast to `Ref<unknown>` bridges the mock's plain ref and the real readonly view.
- **`OPERATOR`** is the fixture identity: legal name, street, city, zip, country and email. It has no VAT number.
- **`mountWithOperator(operator)`** sets the config answer to `configAnswer({ operator })`, mounts the component with the `vuetify` and `i18n` plugins, and flushes promises. It resolves to the wrapper.
- **`beforeEach`** resets the config to `undefined` and loads the `en` locale.
- **Test cases** (all look up `[data-test="footer-operator"]`):
  - Nothing is rendered before the config loads.
  - Nothing is rendered when the config has no operator.
  - The line is rendered when the component's own `loadConfig` call is what supplies the answer. This test uses `mockImplementationOnce`.
  - With a VAT number, the text is `© Example S.r.l. · VAT IT12345678901`.
  - Without a VAT number, the text is `© Example S.r.l.`.

## Relationships
- **`src/modules/site/components/FooterOperator.vue`** is the component under test. It is mounted directly, and the spec relies on its `data-test="footer-operator"` hook.
- **`tests/support/unit/config-answer.ts`** provides `configAnswer()`, which builds a config response. By default it fills in an operator, so the "no operator" test spreads it and sets `operator: undefined`.
- **`tests/support/unit/wire-modules.ts`** provides `wireModulesIntoCore()`. The spec calls it once at module load, before the mock is declared.

## Notes
- The expected text uses an English locale, so the `beforeEach` locale load is needed for the "VAT" label and the "©" format assertions.
- The "own request" test checks that the component calls `loadConfig` and that its result is reflected. The mocked `loadConfig` sets the answer itself, because the mock doesn't populate `publicConfig`.
- The spec also depends on `@/i18n` (`i18n`, `loadLocale`) and `@/ui/vuetify` for the plugins it mounts with.
