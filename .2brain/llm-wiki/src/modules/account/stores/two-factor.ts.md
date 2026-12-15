---
source: src/modules/account/stores/two-factor.ts
source_sha256: 688b2b8540302e5224efea4502c6a535e924f20512fa775a9489b9aba3b9e819
context_sha256: 42384867fc611313fda80a8834335fda493a132a1ae1a11938c18e953eb1c70f
generated_at: 2026-12-14T10:17:55.075628+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/stores/two-factor.ts

## Purpose
Pinia store (Composition API) `account-two-factor` that covers every 2FA surface in the account module: the account's armed and available methods, the enrollment flow (setup → confirm → backup codes), and the login-time challenge (send → submit). It also holds the server-driven `resendAfter` cooldown in one place, because both the login challenge and the enrollment panel need it.

## Key elements
- `useAccountTwoFactorStore` – the exported store. It is built on `useStructureRestApi` (resource key `account-two-factor`) and uses `fetchAny` for its calls.
- `LoginChallenge` (internal interface) – the login-time challenge: `challenge?`, `expiresAt`, `methods`, `defaultMethod?` and `remember?`.
  - `remember` carries the login form's "remember me" choice across the two steps, because an `MfaChallenge` response has no such field. `submitLoginCode` sends it on `LoginTwoFactorRequest`.
  - `challenge` and `remember` are both absent for an OAuth-originated challenge (see `beginOAuthChallenge`). There the token travels in an httpOnly cookie and OAuth has no "remember me" checkbox.
- State refs:
  - `status` – a `TwoFactorStatus`, `undefined` until `fetchStatus` resolves once.
  - `challenge` – the live login challenge.
  - `delivery` – the most recent code delivery, whether from login or enrollment.
  - `resendAvailableAt` – the epoch-ms time the cooldown counts down to.
- `secondsUntilResend` – the remaining seconds, from `useCountdown(resendAvailableAt)`.
- `trackDelivery` – stores a delivery and restarts the cooldown from its `resendAfter`.
- `applyResendCooldown` – wraps a promise. On a `TWO_FACTOR_RESEND_TOO_SOON` 429 it starts the cooldown from the error's own `retryAfter` (via `getRetryAfter`), then rethrows.
- `fetchStatus` – loads the status through `apiGetTwoFactorStatus`. It uses request tickets so a stale answer never overwrites a newer one.
- `refetchProfileThen` (module-level helper) – re-fetches the profile (`fetchProfile(true)`), then returns the write's value.
- `refetchStatusThen` – refreshes status and profile after a write. A failed refresh is toasted via `notifyErrorMessages` and never rejects, so the write's result is still returned.
- `setupMethod(method, code?)` – begins or restarts enrollment of a method.
  - It tracks a delivery if the response includes one.
  - It returns the setup payload, which can contain the TOTP secret. The secret is not cached in the store; the caller (`TwoFactorEnroll.vue`) keeps it in a component-local ref.
- `sendMethodCode(method)` – mails a code for an already-armed delivered method and tracks the delivery.
- Confirm, remove, disable, regenerate-backup-codes and the login-time send/submit actions are imported from `@api`. The visible part of the file is cut off before they are defined, so their exact shapes are not documented here.

## Relationships
- **Account stores**
  - `profile.ts`: `fetchProfile(true)` runs after every write.
  - `credential.ts`, `deletion-restore.ts`: imported by this file. The visible part does not show how they are used.
  - `auth.ts`: supplies the `LoginOutcome` type. Its `login()` `mfa` branch hands off the challenge held here.
- **Composables**
  - `use-countdown.ts`: provides `useCountdown`, which ticks the resend cooldown.
- **Infrastructure and API** (not graph neighbors)
  - `@/infrastructure/session` – the viewer id used in request keys.
  - `@api` – the 2FA endpoints.
  - `@/infrastructure/utils/request-ticket` – request ordering.
  - `@/infrastructure/utils/use-reset-on-viewer-change` – imported; its use is not visible in the shown part.
- **Consumers**: neighbors in `components/` and `views/` are `ProfileTwoFactor.vue`, `ReauthDialog.vue`, `TwoFactorEnroll.vue`, `Login.vue`, `OAuthCallback.vue` and `TwoFactorChallenge.vue`. The page does not detail what each one calls.
- **Tests**: `two-factor-store.spec.ts`, `two-factor-challenge-view.spec.ts` and `oauth-callback-view.spec.ts`.

## Notes
- The cooldown always comes from the server (`resendAfter` or a 429's `retryAfter`), never from a client-invented value.
- Every keyed `fetchAny` here is a write that only borrows a key for its loading flag. Each uses `forced: true`, because the toolkit caches keyed reads for an hour and would otherwise skip the API on repeat calls.
- Request keys include the viewer id (or `'guest'`).
- Every write re-reads the profile, since writes drop the `/account` ETag tag.
- The store follows the `src/modules/account/stores/sessions.ts` pattern: plain refs, with actions that re-read from the server instead of patching state locally.
