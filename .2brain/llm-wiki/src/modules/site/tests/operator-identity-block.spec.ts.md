---
source: src/modules/site/tests/operator-identity-block.spec.ts
source_sha256: 12ab7ce2c49124e4c26dc74ec3e9f5fd0bfb557856f9e17b930ad464cdb9d42f
context_sha256: 608cbaed72b7d32cfbc812025a0b19de1cc0bf4dd0b60e283a0a0c7deaf5fcfc
generated_at: 2026-12-14T12:48:24.238919+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/site/tests/operator-identity-block.spec.ts

## Purpose
Vitest spec for the `OperatorIdentityBlock` component, which shows the provider identity required by e-Commerce Directive Art. 5. It checks that the block renders nothing until the config loads, shows all required fields afterwards, and shows the optional rows (phone, VAT number, trade register, registration number) only when the operator has values for them.

## Key elements
- **`vi.mock('@/infrastructure/config.ts')`**: replaces the config module. `publicConfig` becomes a plain `ref()`, and `loadConfig` and `resetConfig` become mocks.
- **`wireModulesIntoCore()`**: called at module level to set up the module wiring the component needs.
- **`answerConfig(answer)`**: sets `publicConfig.value`, which simulates the `GET /config` answer. It casts to `Ref<unknown>` because the real `publicConfig` is a readonly view of the same shape.
- **`REQUIRED`**: an operator fixture with `legalName`, `street`, `city`, `zip`, `country` and `email`, and no optional fields.
- **`operatorAnswers(extra)`**: calls `answerConfig(configAnswer({ operator: { ...REQUIRED, ...extra } }))`.
- **`renderedText()`**: mounts the component with the `vuetify` and `i18n` plugins, awaits `flushPromises`, and returns the text of `[data-test="operator-identity"]`.
- **`beforeEach`**: resets the config to `undefined` and loads the `en` locale.

Test cases:
- Renders nothing while the config is unknown.
- Renders nothing when the config has no operator.
- Shows the name, address (`Via Roma 1, 20100 Milano, Italy`) and email.
- Shows the phone, VAT number, trade register and registration number when they are set.
- Omits the `Phone`, `VAT number`, `Trade register` and `Registration number` rows when the operator has no values for them.

## Relationships
- Mounts `src/modules/site/components/OperatorIdentityBlock.vue`, the component under test.
- Uses `configAnswer` from `tests/support/unit/config-answer.ts` to build the config payload.
- Uses `wireModulesIntoCore` from `tests/support/unit/wire-modules.ts`.

## Notes
- The "no operator" test builds its payload with `{ ...configAnswer(), operator: undefined }`. `configAnswer` fills a missing operator with a default, so the spread is what removes it.
- The "leaves out" test first asserts that the `Operator` label is present, so the absence checks can actually fail.
- Text assertions depend on the English locale, which `beforeEach` loads.
