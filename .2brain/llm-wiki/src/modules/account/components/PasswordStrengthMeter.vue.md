---
source: src/modules/account/components/PasswordStrengthMeter.vue
source_sha256: c2d331c54e350dc1ac67ca54e65cd0dc42885ee2c0d7fe9619f4973e9f4abfc0
context_sha256: db080826483a199b518bc55ed35dfe08e16dd90fadc5b8b562414952aab41745
generated_at: 2026-12-14T10:09:09.726522+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/components/PasswordStrengthMeter.vue

## Purpose

A live, advisory-only password strength bar. It takes a `password` string, scores it through `usePasswordStrength`, and shows a coloured Vuetify progress bar with a translated label. It renders nothing for an empty password and never blocks submission, because the schema and the server's own checks are the actual gate. The breach warning is a separate component and is not duplicated here.

## Key elements

- **`password` prop** (`string`, required): the candidate password, read reactively.
- **`usePasswordStrength(computed(() => props.password))`**: supplies `score`, a zxcvbn score of 0–4 that is `undefined` when there is nothing to score.
- **`STRENGTH_LEVELS`**: maps each score 0–4 to an i18n label key and a Vuetify colour.
  - 0 and 1 are `error`.
  - 2 is `warning`.
  - 3 and 4 are `success`.
- **`percent`**: `0` when the score is `undefined`, otherwise `(score + 1) / 5 * 100`.
- **`color`**: the colour for the current level, or `undefined` when there is no score.
- **`label`**: the translated label from `t('users-form.<label key>')`, or `undefined` when there is no score.
- **Template**: a `v-if="password.length > 0"` wrapper with `data-test="password-strength-meter"`. Inside it, a `v-progress-linear` (height 6, rounded, `aria-hidden="true"`) and a `<p aria-live="polite">` showing the label.

## Relationships

- **`use-password-strength.ts`**: the composable that computes the score the component displays.
- **`password-strength-meter.spec.ts`**: the component's test file. The `data-test` attribute is presumably its selector, but the spec's contents aren't visible here.
- **`ProfilePasswordChange.vue`, `PasswordResetConfirm.vue`, `Signup.vue`**: password-entry views and components in the same module, listed as graph neighbours of this file. The file content doesn't show how they use it. Presumably they pass their password field in as `password`.
- **`src/modules/account/index.ts`**: the module's entry point. The file content doesn't show how it relates to this component.

## Notes

- The progress bar is `aria-hidden`. Screen-reader users get the strength only through the `aria-live="polite"` label.
- The label keys live under the `users-form.` i18n namespace, even though the component is in the `account` module.
- Each score fills one fifth of the bar more than the last. Score 0 shows a 20% fill, not an empty bar. The bar is empty only when there is no score, and in that case the whole component is hidden once the password is empty.
