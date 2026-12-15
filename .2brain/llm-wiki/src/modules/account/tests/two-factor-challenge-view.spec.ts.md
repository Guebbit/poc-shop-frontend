---
source: src/modules/account/tests/two-factor-challenge-view.spec.ts
source_sha256: 2938df4fe6aad72e4fc18a08cc95c543d0b8a4a445d02eb0909180dfc275bab8
context_sha256: d932bb567855b0b6cfb7e27b8ab7b891064e9c142aa11be479d54d22fc024a1e
generated_at: 2026-12-14T10:32:16.022150+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/tests/two-factor-challenge-view.spec.ts

## Purpose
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
