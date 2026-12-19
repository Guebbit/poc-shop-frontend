---
source: src/modules/site/tests/footer-operator.spec.ts
<<<<<<< HEAD
generated_at: 2026-12-14T12:48:02.322413+00:00
=======
generated_at: 2026-12-19T06:22:26.551580+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# src/modules/site/tests/footer-operator.spec.ts

## Purpose
<<<<<<< HEAD
Vitest unit spec for the `FooterOperator` component, the footer's operator line (e-Commerce Directive Art. 5). It checks that nothing renders until `GET /config` has answered, and that the legal name is printed afterwards, with the VAT number when the operator has one.

## Key elements
- **`wireModulesIntoCore()`**: called at module load to set up the module wiring the component needs.
- **`vi.mock('@/infrastructure/config.ts')`**: replaces the config module with `publicConfig` as a plain `ref()`, `loadConfig` as a `vi.fn` that resolves, and `resetConfig` as a `vi.fn`.
- **`answerConfig(answer)`**: sets `publicConfig.value`. It casts the plain ref to `Ref<unknown>`, because the real `publicConfig` is a readonly view of the same shape.
- **`OPERATOR`**: fixture with `legalName`, `street`, `city`, `zip`, `country` and `email`. It has no VAT number.
- **`mountWithOperator(operator)`**: answers the config with `configAnswer({ operator })`, mounts the component with the `vuetify` and `i18n` plugins, and resolves to the wrapper after `flushPromises()`.
- **`beforeEach`**: resets `publicConfig` to `undefined` and loads the `en` locale.
- **Test cases** (all look up `[data-test="footer-operator"]`):
  - The line is not drawn before the config loads.
  - Nothing is drawn when the config has no operator.
  - The line is drawn when the component's own `loadConfig` call is what supplies the config. The test does this with `mockImplementationOnce`.
  - With a VAT number the text is `© Example S.r.l. · VAT IT12345678901`.
  - Without a VAT number the text is `© Example S.r.l.`.

## Relationships
- **`src/modules/site/components/FooterOperator.vue`**: the component under test, mounted with Vuetify and i18n.
- **`tests/support/unit/config-answer.ts`**: provides `configAnswer`, which builds the fake `/config` payload. It fills in a default operator when none is given.
- **`tests/support/unit/wire-modules.ts`**: provides `wireModulesIntoCore`, called once at the top of the spec.

## Notes
- To test the "no operator" case, the spec spreads `configAnswer()` and sets `operator: undefined`. Passing `undefined` to `configAnswer` would get the default operator back.
- The expected text is checked against the English locale, so `loadLocale('en')` in `beforeEach` matters.
- The first test mounts without awaiting `flushPromises`. It only checks the initial, pre-config state.
- Besides its graph neighbors, the spec imports `loadConfig` and `publicConfig` from `@/infrastructure/config.ts` (mocked), `i18n` and `loadLocale` from `@/i18n`, and `vuetify` from `@/ui/vuetify`.
=======
Vitest unit spec for the `FooterOperator` component, which renders the footer's operator line (e-Commerce Directive Art. 5). The line must not appear until `GET /config` has answered. After that it shows the operator's legal name, plus the VAT number if the operator has one.

## Key elements
- `wireModulesIntoCore()`: called at module load to register modules before the tests run.
- `vi.mock('@/infrastructure/config.ts')`: replaces the infrastructure config module, imported via the `@/` alias. `publicConfig` becomes a plain `ref()`, `loadConfig` becomes a `vi.fn` that resolves, and `resetConfig` becomes a `vi.fn`.
- `answerConfig(answer)`: sets `publicConfig.value`, with a single `Ref<unknown>` cast. The real `publicConfig` is a readonly view of the same shape.
- `OPERATOR`: fixture with `legalName`, address fields, and `email`, and no VAT number.
- `mountWithOperator(operator)`: sets the config answer to `configAnswer({ operator })`, mounts the component with the `vuetify` and `i18n` plugins, then resolves to the wrapper after `flushPromises()`.
- `beforeEach`: resets `publicConfig` to `undefined` and awaits `loadLocale('en')`.
- Test cases, all selecting `[data-test="footer-operator"]`:
  - Not rendered before the config has loaded.
  - Not rendered when the config has no operator.
  - Rendered when the component's own `loadConfig` call is what supplies the answer, using `mockImplementationOnce`.
  - With a VAT number, the text is `© Example S.r.l. · VAT IT12345678901`.
  - Without a VAT number, the text is `© Example S.r.l.`.

## Relationships
- `src/modules/site/components/FooterOperator.vue`: the component under test, mounted with Vuetify and i18n.
- `tests/support/unit/config-answer.ts`: supplies `configAnswer()`, which builds a full `/config` response. The "no operator" test spreads its result and sets `operator: undefined`, because `configAnswer` fills in a default operator when none is given.
- `tests/support/unit/wire-modules.ts`: supplies `wireModulesIntoCore()`.

## Notes
- The expected text uses the English locale, which is why `loadLocale('en')` runs before each test.
- The tests that wait for config use `flushPromises()`. The first test mounts without flushing and asserts the line is absent.
- The spec also imports `@/i18n` and `@/ui/vuetify` through the `@/` alias, and mocks the config module the component reads from.
>>>>>>> core
