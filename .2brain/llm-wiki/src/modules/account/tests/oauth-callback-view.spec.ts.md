---
source: src/modules/account/tests/oauth-callback-view.spec.ts
source_sha256: 99e6422d48c1909fa2871f993f76405f90f9aadb86d9b97b08eece7e678a16a8
context_sha256: 6288c3fc1b8677f8f38bd085c0a2560c9a75ff72c1f5c4d9a5d2c07367b03607
generated_at: 2026-12-14T10:24:23.180641+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/tests/oauth-callback-view.spec.ts

## Purpose
Vitest spec for the `OAuthCallback` landing page. It checks what the page decides for each query-string outcome the backend can redirect with: a newly connected provider, an account in its deletion grace period, a second-factor challenge, or a refusal. Navigation and the post-login redirect are stubbed, so the tests cover the page's decisions, not real routing.

## Key elements
- `query`: mutable object that the mocked `useRoute()` returns as `query`. Each test sets it before mounting.
- `redirectAfterLogin`, `addMessage`, `push`: spies for the post-login redirect, the toast store and `router.push`. `push` is created with `vi.hoisted` so the `vue-router` mock factory can reference it.
- `vi.mock` stubs:
  - `vue-router` (`useRoute`, `useRouter`, a stub `RouterLink`).
  - `src/modules/account/composables/use-post-login-redirect.ts` (`usePostLoginRedirect`).
  - `@guebbit/vue-toolkit` (keeps the real exports and overrides `useNotificationsStore`).
- `mountPage()`: mounts `OAuthCallback` with the Vuetify and i18n plugins.
- `beforeEach`: sets a fresh Pinia, clears mocks, resets `query`, and loads the `en` locale.
- Test groups:
  - **Connected provider**: `linked=google` produces the toast "Google is connected. You can now sign in with it." and calls `redirectAfterLogin` once.
  - **Deletion grace**: `deletionPending` with `purgeAt` and `expiresAt` fills the restore store's `pending` and pushes the `AccountRestoreChallenge` route, without calling `redirectAfterLogin`. If a date is missing, there is no offer and the ordinary redirect runs.
  - **Second-factor challenge**: `mfaRequired` with a JSON `methods` list fills the two-factor store's `challenge` and pushes the `TwoFactorChallenge` route. An `it.each` runs three malformed `methods` values (not a list, entries missing a field, entries of the wrong type). Each leaves no challenge and runs the ordinary redirect.
  - **Refusals**: `account_exists`, `already_linked` and `link_expired` each render their own text, and `redirectAfterLogin` is not called.

## Relationships
- `src/modules/account/views/OAuthCallback.vue`: the component under test.
- `src/modules/account/stores/deletion-restore.ts`: `useAccountDeletionRestoreStore().pending` is asserted after the deletion redirect.
- `src/modules/account/stores/two-factor.ts`: `useAccountTwoFactorStore().challenge` is asserted after the MFA redirect.
- `tests/support/unit/wire-modules.ts`: `wireModulesIntoCore()` is called at module load, before the other setup.
- `src/app/forget-viewer-queries.ts`: the spec does not import it. It is presumably reached through the component or the stores.

## Notes
- Cases that don't reach a challenge or refusal fall through to `redirectAfterLogin`. The malformed-`methods` and missing-date cases rely on this and assert that the page treats the bad input as no challenge or offer.
- Refusal assertions check the English text, so they depend on `loadLocale('en')` having run.
