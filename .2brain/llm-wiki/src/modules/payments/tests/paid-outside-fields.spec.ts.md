---
source: src/modules/payments/tests/paid-outside-fields.spec.ts
source_sha256: e3e0951bb7f0890cc04fe5e37d3513dfe0e69868a1fc46135331286194d1ee1f
context_sha256: dc3feda2e3e440ad930ab8d1b233e9c574fcbb3aeef628c7dca16b9708f51970
generated_at: 2026-12-14T12:14:57.189042+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/payments/tests/paid-outside-fields.spec.ts

## Purpose
Vitest unit spec for the `PaidOutsideFields` component, the statement staff attach to a refund. It pins three behaviors:
- The model value is `undefined` while the switch is off.
- The value is the contract's `PaidOutside` once the switch is on.
- An emptied reference is dropped rather than sent empty.

## Key elements
- `mountFields(initial?)`: mounts `PaidOutsideFields` with the `vuetify` and `i18n` plugins. It wires `modelValue` and the `onUpdate:modelValue` listener to a local `model` object, and it calls `wrapper.setProps` so the component sees each update. It returns `{ wrapper, model }`, so tests can read back the latest emitted value.
- `beforeEach`: sets a fresh Pinia and loads the `en` locale.
- Test "off by default": with no initial value, `[data-test=paid-outside-method]` does not exist and `model.value` is `undefined`.
- Test "starts at cash...": turning on `[data-test=paid-outside-switch] input` emits `{ method: 'cash' }` and shows the method field. Typing `R-1` into `[data-test=paid-outside-reference] input` gives `{ method: 'cash', reference: 'R-1' }`. Turning the switch off emits `undefined`.
- Test "removes an emptied reference": starting from `{ method: 'bank_transfer', reference: 'R-1' }`, setting the reference to `''` emits `{ method: 'bank_transfer' }`, with no `reference` key.

## Relationships
- Mounts `src/modules/payments/components/PaidOutsideFields.vue`, the component under test. It is selected through the `data-test` attributes `paid-outside-switch`, `paid-outside-method` and `paid-outside-reference`.
- Calls `wireModulesIntoCore()` from `tests/support/unit/wire-modules.ts` once at module load, before any test runs.
- Uses `PaidOutside` from `@types`, plus `i18n`/`loadLocale` from `@/i18n` and `vuetify` from `@/ui/vuetify`.

## Notes
- The `onUpdate:modelValue` prop is quoted and carries an ESLint `naming-convention` disable comment, because Vue's v-model listener prop is literally named that.
- The `wireModulesIntoCore` import uses a relative path with an explicit `.ts` extension, not an alias.
