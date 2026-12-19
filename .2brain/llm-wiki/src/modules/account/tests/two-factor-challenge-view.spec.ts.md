---
source: src/modules/account/tests/two-factor-challenge-view.spec.ts
source_sha256: 8b192eca791f2b191923fa6e14b38544d020574e5f724d7fd28f529b7468aa1c
context_sha256: d932bb567855b0b6cfb7e27b8ab7b891064e9c142aa11be479d54d22fc024a1e
<<<<<<< HEAD
generated_at: 2026-12-14T10:32:16.022150+00:00
=======
generated_at: 2026-12-19T06:17:12.181424+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/tests/two-factor-challenge-view.spec.ts

## Purpose
<<<<<<< HEAD
Vitest spec for the `TwoFactorChallenge.vue` view. It covers the view's accessibility fix: the ticking countdown text is no longer a live region, and a separate `role=status` element announces state. It also covers the "back to login" link for expired or locked-out challenges, and the view's handling of different error responses when a code is submitted. It also checks that the submit button is greyed while a check is in flight, so a double press sends the code once. The module comment says the announcement logic itself is proven in `use-countdown.spec.ts`. This file proves the view is wired to it.

## Key elements
- `wireModulesIntoCore()`: called at load time to wire modules into core, imported from the shared test support.
- `push` (via `vi.hoisted`): a shared mock of the router's `push`. Cases use it to see where the view sent the visitor.
- `vi.mock('vue-router')`: stubs `RouterLink`, `useRoute` and `useRouter` (`push`, `replace`).
- `loginTwoFactor` (via `vi.hoisted`): a mocked `@api` login call that never resolves, so a case can press the button again while the call is in flight. The rest of `@api` stays real.
- `challengeExpiring(expiresAt)`: builds an `mfa` login challenge whose only varying field is `expiresAt`. The challenge offers an `email` method.
- `mountChallenge({ attachTo })`: mounts the view with the real `vuetify` and `i18n` plugins.
- `beforeEach` / `afterEach`: set up a fresh Pinia and load the `en` locale.
- Test groups:
  - **The countdown**: the ticking `<p>` has no `role`, and a separate `form [role=status]` exists.
  - **An expired challenge**: the submit button is disabled, a "Back to login" link shows, and the live region says "expired".
  - **The way back to login**: the link is shown while the challenge is still live, and the submission outcomes below are checked.
    - A 429 is terminal. The challenge is dropped, a locked-out message appears ("sign in again"), the submit button is gone and only the login link remains.
    - A 429 with policy `mfa-challenge` says "Too many wrong codes" and names no minutes.
    - A 429 with policy `mfa` and `retryAfter` shows the wait in whole minutes, rounded up (`it.each`: 60 s gives "Wait 1 minute", 125 s gives "Wait 3 minutes").
    - A 422 `TWO_FACTOR_FACTORS_OFF` keeps the form, switches the code input to `inputmode=text` (backup-code mode) and shows the server message.
    - A plain 422 is not terminal. The challenge is kept and the submit button stays.
    - A `'deletion-pending'` result pushes the route named `AccountRestoreChallenge`, called exactly once.
  - **While the code is being checked**: the submit button is greyed so a second press sends the code once. This test is partly cut off in the source I was given.

## Relationships
- `src/modules/account/views/TwoFactorChallenge.vue`: the component under test. The spec finds it through `data-test` hooks such as `two-factor-challenge-code`, `-submit`, `-back-to-login`, `-locked-out` and `-submit-error`.
- `src/modules/account/stores/two-factor.ts`: `useAccountTwoFactorStore()` seeds state with `beginLoginChallenge(...)`. Cases spy on `submitLoginCode` to simulate rejections or `'deletion-pending'`, and check the store's challenge state afterwards.
- `tests/support/unit/fixtures.ts`: supplies `aProblem(status, errors)` to build problem-style error responses for the mocked rejections.
- `tests/support/unit/wire-modules.ts`: supplies `wireModulesIntoCore`, which runs before the mocks and tests.

## Notes
- The tests mock the store's `submitLoginCode` for the error paths, and mock only `loginTwoFactor` in `@api` for the in-flight test.
- The in-flight test mounts with `attachTo: document.body` because jsdom only submits a form from a click when the form is connected to the document.
- Most cases return promise chains (`setValue`, then `trigger('submit')`, then `flushPromises`) instead of using `async`/`await`.
=======
Vitest component spec for `TwoFactorChallenge.vue`, the login-time 2FA challenge view. It checks that the view is wired to the countdown announcement logic (the visible ticking text is not a live region, and a separate `role=status` element carries the announcement). It also checks that an expired or locked-out challenge leaves a "back to login" way out, that terminal and non-terminal server errors are handled correctly, and that the submit button is disabled while a check is in flight so the code is sent once.

## Key elements
- `wireModulesIntoCore()`: called at module load to wire the modules into core before anything mounts.
- `push` (hoisted `vi.fn`): mocked router `push`, used to see where the view navigates. The `vue-router` mock also stubs `RouterLink`, `useRoute` and `useRouter`.
- `loginTwoFactor` (hoisted mock): replaces the `@api` export with a promise that never resolves. This holds the login call open so a test can press the button again mid-flight. The other `@api` exports are kept.
- `challengeExpiring(expiresAt)`: builds an `mfa` challenge fixture with an email method. `expiresAt` is the only value each case varies.
- `mountChallenge({ attachTo })`: mounts the view with the real `vuetify` and `i18n` plugins.
- `beforeEach` / `afterEach`: set a fresh Pinia and load the `en` locale.
- Test groups:
  - **The countdown**: the ticking `<p>` has no `role` and contains "expires in". A distinct `form [role=status]` exists.
  - **An expired challenge**: the submit button is disabled, a "Back to login" link is shown, and the live region says "expired".
  - **The way back to login**:
    - The back-to-login control is present while the challenge is still live.
    - A 429 is terminal. The challenge is cleared, the `locked-out` message says "sign in again", the submit button is removed, and the back link remains.
    - A 429 with `policy: 'mfa-challenge'` says "Too many wrong codes" and names no minutes.
    - A 429 with `policy: 'mfa'` and `retryAfter` of 60 or 125 seconds says "Wait 1 minute" or "Wait 3 minutes" (whole minutes, rounded up).
    - A 422 `TWO_FACTOR_FACTORS_OFF` keeps the form, switches the input to `inputmode=text` (backup-code mode) and shows the error message.
    - A plain 422 is not terminal, so the form stays.
    - A `'deletion-pending'` result sends the user to the `AccountRestoreChallenge` route via `push`.
  - **While the code is being checked**: the submit button is greyed during the in-flight check (the file is cut off in this part).

## Relationships
- `src/modules/account/views/TwoFactorChallenge.vue`: the component under test. The spec finds its elements by `data-test` selectors such as `two-factor-challenge-code`, `-submit`, `-back-to-login`, `-locked-out` and `-submit-error`.
- `src/modules/account/stores/two-factor.ts`: the tests use `useAccountTwoFactorStore()`. They call `beginLoginChallenge` to seed a challenge and spy on `submitLoginCode` to simulate rejections or `'deletion-pending'`. They also read the store's `challenge` property.
- `tests/support/unit/wire-modules.ts`: provides `wireModulesIntoCore`.
- `tests/support/unit/fixtures.ts`: provides `aProblem(status, errors)`, which builds the problem-style errors used in the 429 and 422 cases.
- It also imports `@/i18n` and `@/ui/vuetify`, which supply the real plugins used in `mountChallenge`.

## Notes
- The rate-limit and factors-off cases mock the store's `submitLoginCode` directly. Only the in-flight case uses the `@api` `loginTwoFactor` mock.
- The in-flight test mounts with `attachTo: document.body`, because jsdom only submits a form from a click when the form is connected.
- Several cases chain promises (`setValue` → `trigger('submit')` → `flushPromises`) and return the chain instead of using `async`/`await`.
- `use-countdown.spec.ts` covers the announcement logic itself. This file only checks that the view uses it.
>>>>>>> core
