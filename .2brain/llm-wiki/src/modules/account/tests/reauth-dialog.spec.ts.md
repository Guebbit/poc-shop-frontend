---
source: src/modules/account/tests/reauth-dialog.spec.ts
source_sha256: 3c90e7e7374ef93e7acd0dc72862604527e7a33a1b5fc70c1b73e4720aecd1b3
context_sha256: ccc8f074540b02d75b64c5c98b6b9addaf5c18d97deb7569f6c8f5ccfa126337
generated_at: 2026-12-14T10:30:03.215771+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/tests/reauth-dialog.spec.ts

## Purpose
Unit tests for the `ReauthDialog` component, which is the UI half of the step-up (re-authentication) flow. Another spec, `step-up.spec.ts`, covers the interceptor's park/replay mechanics by driving the prompt store directly; this file covers what the dialog does once that store opens. It tests submit, success, an inline error on a wrong password, and cancel. It also tests the optional OTP field and the email-code flow for accounts with no password.

## Key elements
- **`wireModulesIntoCore()`** is called at module load so the `account` module's i18n dictionary is registered.
- **Mocks for `../stores/reauth.ts`:**
  - `reauth`, `reauthMethods` and `sendReauthCode` are `vi.fn` stubs.
  - `reauthing` is a `ref` that reports whether a re-authentication is in flight.
  - `useReauthStore` returns `{ reauth, reauthing }`.
  - `reauthSendRetryAfter` reads `error.retryAfter`.
- **Mock for `../stores/two-factor.ts`:** `useAccountTwoFactorStore` is replaced with `status`, `secondsUntilResend`, `fetchStatus` and `sendMethodCode` stubs.
- **`mountDialog()`** mounts `ReauthDialog` with the `vuetify` and `i18n` plugins. `VDialog` is stubbed to a plain `<div><slot /></div>`.
- **`settled(wrapper)`** awaits two render ticks. The first lets the prompt open. The second lets the server's method list arrive and the form it selects render.
- **`beforeEach`** creates a fresh Pinia, resets all mocks, and defaults `reauthMethods` to `['password']`. It also resets the refs and awaits `loadLocale('en')`.
- **`openForEmail()`** mocks `reauthMethods` to `['email']`, mounts the dialog, requests a step-up, and returns `{ wrapper, stepUp }` after two ticks.
- **`describe('ReauthDialog')`** cases:
  - Nothing renders while no step-up is pending.
  - The password prompt appears once the store opens it, with submit disabled.
  - `reauth({ method: 'password', password })` resolves the pending step-up.
  - A rejected `{ status: 422 }` shows "That password is not right. Try again." and the dialog stays open.
  - An OTP field appears only when the challenge named `otp`. The submit stays disabled until it is filled, and `otp` is sent beside the password.
  - No OTP field appears for a recency-only challenge.
  - Cancel rejects the step-up with `REAUTH_CANCELED`.
- **`describe('ReauthDialog — an account with no password')`** cases:
  - The dialog shows the send button and code field instead of a password field.
  - A successful send disables the button and shows the returned cooldown (30) on it.
  - A 429 starts the countdown from its `retryAfter` (12) and shows the error message.
  - Typing the code and submitting calls `reauth({ method: 'email', code })`.

## Relationships
- **`src/modules/account/components/ReauthDialog.vue`** is the component under test. It is mounted and driven through its `data-test` selectors (`reauth-dialog-password`, `-otp`, `-code`, `-send`, `-sent`, `-submit`, `-cancel`).
- **`tests/support/unit/mounted-vm.ts`** provides `nextRenderTick`, used to wait for renders.
- **`tests/support/unit/wire-modules.ts`** provides `wireModulesIntoCore`, which registers module wiring such as the account i18n copy.

## Notes
- The real prompt store (`useReauthPromptStore`) is used deliberately, since its open/close wiring is what the dialog drives. `useReauthStore` is mocked.
- The file's header comment says the 422-vs-other error branch is covered by a separate spec because it needs an unstubbed `VDialog` and an identity `t`, neither of which this file uses.
- Cases that never await the step-up attach `.catch(() => undefined)`, because a cancel rejects the promise.
- In the wrong-password case the promise deliberately never settles, because the prompt stays open.
- The tests are written as returned promise chains rather than `async/await`.
