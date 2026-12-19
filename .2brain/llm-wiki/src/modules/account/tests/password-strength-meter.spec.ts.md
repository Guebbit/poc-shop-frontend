---
source: src/modules/account/tests/password-strength-meter.spec.ts
generated_at: 2026-12-19T11:13:15.146189+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/tests/password-strength-meter.spec.ts

## Purpose
Vitest unit spec for `PasswordStrengthMeter.vue`. It checks that the meter renders nothing for an empty password, shows a bar and label once a score exists, and never renders a breach warning. The breach warning belongs to a separate component (`use-password-breach-check.ts`'s own hint).

## Key elements
- `score`: a module-level `ref<0|1|2|3|4>()` that tests set to control what the mocked composable reports. `undefined` means not yet scored.
- `vi.mock('../composables/use-password-strength.ts')`: replaces `usePasswordStrength` (in `src/modules/account/composables/use-password-strength.ts`) with a stub that returns `{ score }`, so no real strength scoring runs.
- `mountMeter(password)`: mounts the component with the `password` prop and the `i18n` and `vuetify` plugins.
- Tests:
  - **Empty password:** with `score` unset, `[data-test="password-strength-meter"]` does not exist.
  - **Scored password:** with `score = 4` and password `'correct-horse'`, the meter element exists and the text contains `Strong`.
  - **Breach warning:** with `score = 0`, `[data-test="password-breached-warning"]` does not exist.

## Relationships
- `src/modules/account/components/PasswordStrengthMeter.vue`: the component under test, mounted via `@vue/test-utils`.
- `tests/support/unit/wire-modules.ts`: provides `wireModulesIntoCore()`, which the spec calls once at module load, before the tests run.
- It also imports `i18n` and `loadLocale` from `@/i18n`, and `vuetify` from `@/ui/vuetify`.

## Notes
- The first two tests call `await loadLocale('en')` so the `'Strong'` label resolves. The third test skips this because it only asserts that an element is absent.
- `score` is shared across tests and is not reset in a `beforeEach`. Each test sets it explicitly.
- The `wire-modules.ts` import uses a relative path with a `.ts` extension.
