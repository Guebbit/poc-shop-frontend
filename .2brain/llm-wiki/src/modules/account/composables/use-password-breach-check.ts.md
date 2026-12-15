---
source: src/modules/account/composables/use-password-breach-check.ts
source_sha256: 7ce9634339bad252fdb316f945e7053d243255e703176d381db87e1f4dc1cdab
context_sha256: 988fbce463b2a78271d49b53aaefdd7522a8e982ec9b8992705cd1f940fe56b8
generated_at: 2026-12-14T10:13:18.895331+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/composables/use-password-breach-check.ts

## Purpose
A Vue composable that runs a debounced, advisory breach check of a candidate password against `POST /account/password/check` as the user types. It never gates submission. The password-set paths are the real authority and re-check server-side regardless of what this endpoint returned.

## Key elements
- `usePasswordBreachCheck(delayMs = 500)`: the only export. It returns `{ breached, checking, check }`.
- `breached` (`ref<boolean>`): whether the last checked password matched a known-breached one. Display only.
- `checking` (`ref<boolean>`): true while a request is in flight, so callers can show a spinner.
- `check(password)`: call on every input event.
  - A non-empty value queues a debounced check.
  - An empty value cancels any pending check and resets `breached` and `checking` to `false`.
- Internal `send`: a lodash `debounce` that is trailing-edge only. It calls `checkPasswordBreached({ password })` from `@api`.
- Internal `requestId` counter: a response is applied only if it belongs to the latest request, so a slow earlier response can't overwrite a newer verdict.
- `onScopeDispose(() => send.cancel())`: cancels a pending trailing call when the owning scope is torn down.

## Relationships
- Used by `src/modules/account/views/Signup.vue`, `src/modules/account/components/ProfilePasswordChange.vue` and `src/modules/account/views/PasswordResetConfirm.vue`, the three forms that ask for a brand-new password.
- Covered by `src/modules/account/tests/use-password-breach-check.spec.ts`.
- Listed as a neighbor of `src/modules/account/index.ts`. The file content doesn't show how the two are connected.
- Calls `checkPasswordBreached` from `@api`.

## Notes
- Errors fail open. A rejected request sets `breached` to `false` (only if it is still the latest request), so an outage never alarms or blocks the user.
- The 500 ms default keeps usage under the endpoint's budget of about 20 requests per window per caller, according to the doc comment.
- `checking` is cleared only by the latest request. An older in-flight request that finishes after a newer one starts does not touch it.
- Clearing the field doesn't invalidate a request that is already in flight, because `requestId` isn't bumped. A late response can still set `breached` after the field is emptied.
