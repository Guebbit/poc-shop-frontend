---
source: src/modules/account/stores/deletion-restore.ts
source_sha256: 822c5336b26d95f3ff63d8b1517287b0e6b5315904902d5d86ee45deac74e238
context_sha256: 7be1c45e03edb5c217ad12a0fb86a822379ebfc05d0e8aca444a5eb7268fa236
generated_at: 2026-12-14T10:16:19.514125+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/stores/deletion-restore.ts

## Purpose
Pinia store for the screen shown between sign-in and session when the account is in its deletion grace period. The server has issued a claim check (challenge) instead of a session, and the user chooses to restore the account or leave it to be erased. The store holds the offer from whichever sign-in path produced it (password step, second step, or OAuth redirect) and redeems it.

## Key elements
- `useAccountDeletionRestoreStore` is the Pinia store with id `account-deletion-restore`, written in Composition API form.
- `pending` is a ref holding the live `PendingRestore` offer, or `undefined` when there is none (reload, bookmarked URL, spent offer).
- `PendingRestore` (internal interface) has these fields:
  - `challenge?`: the claim check, absent for OAuth.
  - `expiresAt`: when the claim check stops being accepted.
  - `purgeAt`: when the account is erased unless restored.
  - `remember?`: the "remember me" choice, absent for OAuth.
- `begin(outcome, remember)` opens the offer from the `deletion-pending` branch of a `LoginOutcome`, storing the challenge, both dates and the remember flag.
- `beginOAuth({ purgeAt, expiresAt })` opens the offer for OAuth. Only the dates are stored, because the claim check rides an httpOnly cookie.
- `clear()` drops the offer.
- `restoreAndSignIn()` redeems the claim check:
  - It calls `apiLoginRestore` with the challenge, sending `RememberTier.long` if `remember` is set.
  - It then calls `useCredentialStore().adoptSession(data, remember ?? false)`.
  - It then calls `useAccountProfileStore().fetchProfile(true, data.account)` and clears the offer.
  - It rejects with `NO_ACTIVE_RESTORE` when there is no offer. A spent or expired claim check surfaces the API's 401.
- `loading` comes from `useStructureRestApi` (`@guebbit/vue-toolkit`), configured with the shared `queryClient`. The API call is wrapped in its `fetchAny`.

## Relationships
- `src/modules/account/stores/auth.ts`: the file imports the `LoginOutcome` type from here, and `begin` takes its `deletion-pending` variant.
- `src/modules/account/stores/credential.ts`: `adoptSession` starts the session after a successful restore.
- `src/modules/account/stores/profile.ts`: `fetchProfile` loads the profile once the session is adopted.
- `src/modules/account/views/AccountRestoreChallenge.vue`: the restore/leave screen that this store backs.
- `src/modules/account/views/Login.vue`: the password and second-step sign-in entry point that leads to the offer.
- `src/modules/account/views/OAuthCallback.vue`: the OAuth redirect entry point that leads to the offer.
- The other graph neighbors (`src/modules/account/index.ts`, `src/modules/account/stores/two-factor.ts`, and the specs `src/modules/account/tests/account-restore-challenge-view.spec.ts`, `src/modules/account/tests/auth-login-restore.spec.ts`, `src/modules/account/tests/oauth-callback-view.spec.ts`, `src/modules/account/tests/two-factor-store.spec.ts`) are related through the dependency graph. The file content does not show how they use this store.

## Notes
- The offer lives only in memory. After a reload or a visit to a bookmarked URL, `pending` is `undefined` and `restoreAndSignIn()` rejects.
- For OAuth, `challenge` and `remember` are undefined. The request is sent without a challenge (the backend reads the cookie) and without a remember tier, and the session is adopted with `remember` as `false`.
- `clear()` runs only after a successful restore and profile fetch. On failure the offer stays in place, so the caller must call `clear()` itself.
