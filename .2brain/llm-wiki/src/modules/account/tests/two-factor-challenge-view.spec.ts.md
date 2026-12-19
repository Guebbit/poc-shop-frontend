---
source: src/modules/account/tests/two-factor-challenge-view.spec.ts
source_sha256: 8b192eca791f2b191923fa6e14b38544d020574e5f724d7fd28f529b7468aa1c
context_sha256: d932bb567855b0b6cfb7e27b8ab7b891064e9c142aa11be479d54d22fc024a1e
generated_at: 2026-12-19T11:16:14.092441+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/tests/two-factor-challenge-view.spec.ts

## Purpose
Vitest + `@vue/test-utils` spec for the `TwoFactorChallenge.vue` view. It checks the view's accessibility wiring: the ticking countdown text is not a live region, and a separate `role=status` element announces state. It also covers the "back to login" link, the terminal and non-terminal error outcomes of a code submission, and that the submit button is disabled while a check is in flight, so the code is sent once.

## Key elements
- `wireModulesIntoCore()`: called at module load to set up module wiring for the tests.
- `push` (hoisted `vi.fn`): the mocked router `push`, used to assert redirects. `vue-router` is mocked with a stub `RouterLink`, `useRoute` and `useRouter`.
- `loginTwoFactor` (hoisted mock): replaces the `@api` export, with the rest of `@api` kept as-is. It returns a never-resolving promise so a test can press submit while the call is still in flight.
- `challengeExpiring(expiresAt)`: builds an `mfa` challenge with one email method. Each test sets only `expiresAt`.
- `mountChallenge({ attachTo })`: mounts the view with the real `vuetify` and `i18n` plugins.
- `beforeEach` / `afterEach`: set a fresh Pinia and load the `en` locale.
- Describe blocks:
  - **countdown**: the ticking `<p>` has no `role`, and a separate `form [role=status]` exists.
  - **expired challenge**: submit is disabled, a "Back to login" link shows, and the live region says "expired".
  - **way back to login**: the back-to-login link also shows while the challenge is live. Each case below mocks `submitLoginCode` on the store to reject or resolve:
    - A 429 is terminal. The challenge is cleared, the locked-out message is shown, the submit button is removed, and only login is offered.
    - A 429 with policy `mfa-challenge` says "Too many wrong codes" and names no wait.
    - A 429 with policy `mfa` and `retryAfter` shows the wait in whole minutes, rounded up (60 s gives "Wait 1 minute", 125 s gives "Wait 3 minutes").
    - A 422 `TWO_FACTOR_FACTORS_OFF` keeps the form, switches the input to text `inputmode` (backup-code mode), and shows the error.
    - A plain 422 is not terminal, so the form stays.
    - A `'deletion-pending'` result pushes to the `AccountRestoreChallenge` route.
  - **while the code is being checked**: the submit button is greyed so a double press sends the code once. The visible content cuts off partway through this block.

## Relationships
- `src/modules/account/views/TwoFactorChallenge.vue`: the component under test, selected through `data-test` attributes.
- `src/modules/account/stores/two-factor.ts`: `useAccountTwoFactorStore` seeds state with `beginLoginChallenge`, is spied on (`submitLoginCode`), and is checked for whether a challenge remains after each outcome.
- `tests/support/unit/wire-modules.ts`: provides `wireModulesIntoCore`.
- `tests/support/unit/fixtures.ts`: provides `aProblem(status, errors)`, which builds the problem-style errors used for the 429 and 422 cases.
- It also imports the real `i18n`/`loadLocale`, `queryClient` and `vuetify` from the app.

## Notes
- The `queryClient` import is not used in the visible portion.
- The in-flight test mounts with `attachTo: document.body`, because jsdom only submits a form from a click when it is connected.
- Most tests return a promise chain instead of using `async`/`await`: `setValue`, then submit, then `flushPromises`, then assertions.
- Assertions rely on English copy ("expires in", "Back to login", "sign in again", "Too many wrong codes").
