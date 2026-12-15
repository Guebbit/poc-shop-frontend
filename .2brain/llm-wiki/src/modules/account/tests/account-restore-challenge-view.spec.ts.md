---
source: src/modules/account/tests/account-restore-challenge-view.spec.ts
source_sha256: 76f2b4dedd2332b438bd88cf365eb33f02adc4afc24868471bceb45d90a8fb0f
context_sha256: fb304087a010a92076443176b42fde18f6156c5609bf68ec9accceb7a8f03a23
generated_at: 2026-12-14T10:18:22.963287+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/tests/account-restore-challenge-view.spec.ts

## Purpose
Vitest component spec for the `AccountRestoreChallenge` view, the page that offers a visitor whose account is scheduled for deletion the chance to restore it. It checks that the page names the erasure date, restores via the store and redirects like a normal login, lets the visitor decline, shows a rejected claim check inline, and sends a visitor with no offer back to `Login`.

## Key elements
- `mountPage(offer = true)`: seeds the restore store with `beginOAuth({ purgeAt, expiresAt })` unless `offer` is false. It then mounts `AccountRestoreChallenge` with the Vuetify and i18n plugins.
- `beforeEach`: installs a fresh Pinia, clears mocks, resolves the `push` and `redirectAfterLogin` mocks, and awaits `loadLocale('en')`.
- Hoisted mocks (`push`, `replace`, `redirectAfterLogin`): `vue-router` is mocked so `useRoute` returns an empty query and `useRouter` returns `{ push, replace }`. `usePostLoginRedirect` is mocked to return `{ redirectAfterLogin }`.
- Test cases:
  - Names the erasure date: the text contains `2026`, a `h:mm` time and "scheduled for deletion".
  - Restore: clicking `[data-test=account-restore-challenge-restore]` calls the store's `restoreAndSignIn` once, then `redirectAfterLogin` once.
  - Refused claim check: when `restoreAndSignIn` rejects with a 401 `UNAUTHORIZED` error, `[data-test=account-restore-challenge-error]` shows the message ("expired") and no redirect happens.
  - Leave: clicking `[data-test=account-restore-challenge-leave]` clears `pending` in the store and calls `push` with route name `Home`.
  - No offer: with no offer, the page calls `replace` with route name `Login`.

## Relationships
- `src/modules/account/views/AccountRestoreChallenge.vue`: the component under test, driven through its `data-test` hooks.
- `src/modules/account/stores/deletion-restore.ts`: `useAccountDeletionRestoreStore` is used for real to seed the offer (`beginOAuth`) and to read `pending`. `restoreAndSignIn` is spied on, so no network call is made.
- `tests/support/unit/wire-modules.ts`: `wireModulesIntoCore()` is called once at module load, before the mocks and tests.

## Notes
- The post-login redirect composable (`use-post-login-redirect.ts`) is mocked, so the post-restore landing is asserted through `redirectAfterLogin` rather than real routing.
- The store is spied on after mounting, so each test installs its spy before the click.
- The date assertions are loose (a year and a time pattern) rather than an exact formatted string.
