---
source: src/modules/account/stores/auth.ts
source_sha256: c609cdfae0a16a06ff2541c69779b1c5c62ab089926a77a9f951fc965290bc7d
context_sha256: 1412cab97bebf191bd80485390e192b25e4562f0817f0c8fecb1b60ce3f9f189
generated_at: 2026-12-14T10:15:44.073171+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/stores/auth.ts

## Purpose
Pinia store (`useAccountAuthStore`, id `account-auth`) that owns the session lifecycle: login, signup, password reset, and logging out. It wraps the generated API calls through `useStructureRestApi` (`fetchAny`) and chains each result into the credential and profile stores. Once a session exists, the editable profile record belongs to `src/modules/account/stores/profile.ts`, not here.

## Key elements
- `LoginOutcome` (exported type): discriminated union that `login()` resolves with.
  - `{ kind: 'session' }`
  - `{ kind: 'mfa', challenge, expiresAt, methods, defaultMethod? }`
  - `{ kind: 'deletion-pending', challenge, expiresAt, purgeAt }`
- `useAccountAuthStore`: the store definition (Composition API form).
- `toLoginOutcome` (internal): maps the raw login response to a `LoginOutcome`.
  - It narrows with `'mfaRequired' in data` and `'deletionPending' in data`.
  - Otherwise it calls `credential.adoptSession(data, remember)`, then `fetchProfile(true, data.account)`, and resolves `{ kind: 'session' }`.
- `login(email, password, remember = false, options?)`:
  - Calls `apiLogin`, mapping `remember` to `RememberTier.long`, or `undefined` when unchecked.
  - Throws if `fetchAny` resolves with no value.
  - `options` are axios overrides, used for example to attach an anti-bot `HumanCheck` token on retry.
- `signup({ email, password, username?, passwordConfirm?, termsAccepted: true, analyticsConsent? }, options?)`:
  - `username` defaults to `email` and `passwordConfirm` to `password`.
  - Sends through `sendKeyed` with an idempotency key from `useIdempotencyKey`.
  - Resolves `undefined`.
- `setAvatarAfterSignup(imageUpload, options?)`: calls `credential.restoreFromCookies()`, then `profile.fetchProfile(true)`, then `profile.updateProfile({ imageUpload }, options)`.
- `requestPasswordReset(email, options?)`: calls `apiRequestPasswordReset`.
- `confirmPasswordReset(token, password, passwordConfirm, termsAccepted?)`: calls `apiConfirmPasswordReset`, then `useAccountProfileStore().endLocalSession()`. `termsAccepted` is sent only when truthy.
- Sign-out actions: the doc comments describe signing out of this session only and signing out of every device (`logoutEverywhere`). The visible content cuts off before their definitions, so they are not described further here.

## Relationships
- `src/modules/account/stores/credential.ts`: `useCredentialStore` holds the token. This store calls `adoptSession` and `restoreFromCookies` on it.
- `src/modules/account/stores/profile.ts`: `useAccountProfileStore` is asked to `fetchProfile`, `updateProfile` and `endLocalSession`. The docs also say it drops its cache on the way out.
- `src/modules/account/stores/two-factor.ts`: the MFA branch of `login` hands back a challenge. The docs say the second step is `useAccountTwoFactorStore().submitLoginCode`, which carries the `remember` choice along.
- `src/modules/account/stores/deletion-restore.ts`: the `deletion-pending` outcome carries a claim check for `POST /account/login/restore`. This is presumably consumed by that store.
- `ProfileSessions.vue`, `index.ts` and `routes.ts` are neighbors in the graph, but the visible content doesn't show how they interact with this store.
- The `tests/` specs cover login with MFA, login with restore, sessions, signup, confirm-once, anti-bot login and the password-reset views.
- External imports: `queryClient` (from the infrastructure query client) is passed to `useStructureRestApi`; `sendKeyed` and `useIdempotencyKey` (from the infrastructure HTTP idempotency helpers) back the signup key; `@api` and `@types` supply the generated API functions, `RememberTier` and `MfaChallenge`.

## Notes
- `signup` does sign the caller in, but only by setting cookies. The access token is minted later by the router's restore guard or by `setAvatarAfterSignup`. No avatar is sent at signup because the API takes JSON only.
- The signup idempotency key is reused after a lost connection or `IDEMPOTENCY_IN_FLIGHT`. Any actual answer, including a 5xx or a 422, mints a fresh key.
- `login` does not touch the credential store on the MFA branch, because an `MfaChallenge` response carries no token.
- A failed avatar upload after signup leaves a signed-in account with no avatar. The docs say the profile page fixes this.
- `confirmPasswordReset` drops the local session, since the reset invalidates every session server-side.
- The file imports `useAnalyticsConsentStore`, but it isn't used in the visible portion.
