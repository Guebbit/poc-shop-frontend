---
source: src/modules/account/tests/login-antibot.spec.ts
source_sha256: dea36b3ffbd2721e19ea3c74d949f74ec4af0ee9bff06d1981c4d6f5ba345dbc
context_sha256: cf8aa51895e4fda703ee52ad02a5af998ffe036159a3d3145375b63de69d5bf7
generated_at: 2026-12-14T10:23:43.380879+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/tests/login-antibot.spec.ts

## Purpose
Unit test that mounts the real `Login.vue` page and verifies how it handles the antibot human-check token. The token should be surfaced only after the backend refuses a login for lacking one, and it should be sent only on the retry that follows. The human-check widget is stubbed. Its own branching is covered by `src/modules/antibot/tests/human-check.spec.ts`.

## Key elements
- `wireModulesIntoCore()`: called at import time to wire modules into core.
- `vi.mock('vue-router', ...)`: stubs `RouterLink`, `useRoute` and `useRouter`.
- `vi.mock('@api', ...)`: keeps the real module but makes `getConfig` reject with "offline". This keeps the OAuth block, which reads `GET /config` on mount, from offering anything.
- `SOLVED_TOKEN`: the token (`'login-token'`) the stubbed widget emits once solved.
- `refusal()`: builds a 403 problem via `aProblem` with code `ANTIBOT_VERIFICATION_FAILED`.
- `mountLogin(humanChecks)`: spies on `useAccountAuthStore().login`, rejecting the first call with `refusal()` and every later call with `Error('stop here')`. It mounts `Login` with vuetify, i18n and the provided human-checks, and returns `{ login, wrapper }`. The default is a single solved human check. An empty array simulates a build without `antibot`.
- `submitTwice(wrapper)`: fills the email and password, then submits the form twice. The first submit is refused and the second is the retry.
- `beforeEach`: sets a fresh Pinia and loads the `en` locale.
- Tests:
  - With a solved human check, the first `login` call has no 4th argument. The retry's 4th argument has `headers` matching `{ 'antibot-challenge-token': SOLVED_TOKEN }`.
  - With no human check contributed, `login` is called twice and the retry still has no 4th argument, so no header is sent.

## Relationships
- `src/modules/account/views/Login.vue`: the component under test, mounted for real.
- `src/modules/account/stores/auth.ts`: `useAccountAuthStore().login` is spied on. The assertions read its call arguments, where the 4th argument carries the request options and headers.
- `tests/support/unit/wire-modules.ts`: `wireModulesIntoCore` sets up the module wiring before the tests run.
- `tests/support/unit/human-check-stub.ts`: `provideHumanChecks` and `solvedHumanCheck` supply the stubbed widget and its provide/inject contribution.
- `tests/support/unit/fixtures.ts`: `aProblem` builds the 403 refusal.

## Notes
- The assertions read positional argument index 3 of `login`. A change to the store's `login` signature would break them.
- The second test's `expect(login).toHaveBeenCalledTimes(2)` confirms the retry still reached the store when no token was available.
