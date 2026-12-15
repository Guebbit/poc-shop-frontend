---
source: src/modules/account/tests/password-strength-meter.spec.ts
generated_at: 2026-12-14T10:26:05.367279+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/tests/password-strength-meter.spec.ts

## Purpose
Vitest unit spec for the `PasswordStrengthMeter` component. It checks that the meter renders nothing for an empty password, shows a bar and label once a score exists, and never renders a breach warning. The breach hint belongs to a separate component, driven by `use-password-breach-check.ts`.

## Key elements
- `wireModulesIntoCore()`: called at module load, before the tests run, to set up the module wiring the component needs.
- `score`: a module-level `ref<0 | 1 | 2 | 3 | 4>()` that stands in for the strength score. Unset means "not yet scored".
- `vi.mock('../composables/use-password-strength.ts', ...)`: replaces `usePasswordStrength` (in `src/modules/account/composables/use-password-strength.ts`) with a stub that returns `{ score }`, so tests set the score directly.
- `mountMeter(password)`: mounts `PasswordStrengthMeter` with the `password` prop and the `i18n` and `vuetify` plugins.
- Test cases:
  - **Empty password:** loads the `en` locale, sets `score` to undefined, and asserts `[data-test="password-strength-meter"]` is absent.
  - **Scored password:** sets `score` to 4, then asserts the meter element exists and the text contains `Strong`.
  - **Breach warning:** sets `score` to 0 and asserts `[data-test="password-breached-warning"]` is absent.

## Relationships
- `src/modules/account/components/PasswordStrengthMeter.vue`: the component under test, imported and mounted.
- `tests/support/unit/wire-modules.ts`: provides `wireModulesIntoCore`, which the spec calls once at the top.
- Also depends on `@/i18n` (`i18n`, `loadLocale`) and `@/ui/vuetify`.

## Notes
- `score` is shared state across tests and is never reset in an `afterEach`. Each test sets it explicitly before mounting.
- The third test does not call `loadLocale('en')`. It only asserts that something is absent, so it does not need the locale text.
- The header comment says the meter never blocks submission. No test in this file checks that.
