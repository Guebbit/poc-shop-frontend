---
source: src/modules/account/tests/auth-session.spec.ts
source_sha256: 9340e4b8a7572834ebf41d4b26596113b19ddd43130fbbfde6a08363c9fd665b
context_sha256: 281d75651c1c9549dc07a8b06dc58826306052ad2aa86983a15d393d58bb1fa0
generated_at: 2026-12-19T11:11:47.390722+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/tests/auth-session.spec.ts

## Purpose
Unit tests for the account auth store's session flows: `login`, `logout`, `logoutEverywhere` and password reset request. `signup` is covered separately in `auth-signup.spec.ts`. Only the HTTP transport (`orvalMutator`) is mocked. The generated client and the session, profile, credential and observability stores run for real. Assertions therefore check the same session state the router guards read.

## Key elements
- **`wireModulesIntoCore()`**: called at module load to wire the modules into the core before any test runs.
- **`USER`**: the representative user record (`u1` / `ada` / `ada@example.com` / `customer`) shared by the tests.
- **`responses`**: a per-test table of answers keyed by `"METHOD /path"`. It is rebuilt in `beforeEach`. A test that needs a different answer overwrites one entry instead of re-mocking.
  - Defaults cover `POST /account/login`, `GET /account`, `POST /account/password/reset`, `POST /account/password/reset/confirm`, `POST /account/logout` and `DELETE /account/sessions`.
- **`vi.mock('@/infrastructure/http')`**: replaces `orvalMutator`. It builds the key from method and URL, then resolves `parseOrvalFixture(method, url, responses[key])`.
- **`requestedUrls()`**: returns every URL sent to the mocked transport, in call order.
- **`beforeEach`**: creates and activates a fresh Pinia, calls `resetConfig()`, clears the mocks and resets `responses`.
- **`describe('login')`** covers:
  - storing the token and adopting the account view from the login answer with no further call;
  - cookie mode, which signs in with no token;
  - a fresh tab whose deployment answered cookie mode at boot, via `loadSessionMode()`;
  - the `remember` checkbox mapping to the `'long'` tier, with no tier sent otherwise;
  - the published `viewer` projection (`id`, `email`, `role`, `verified`), `isAuth` and `can(...)`;
  - published rules driving `can(...)`, including an admin whose rules are concrete keys and who still can't read `ObservabilitySnapshot`;
  - rules dropped after `clearSession()`;
  - falling back to `GET /account` when the answer has no account view;
  - staying anonymous when the response carries no token.
- **`describe('logout')`**: checks that `logout` ends only this session through `/account/logout`. It also checks that the access token and `viewer` are cleared. The shown part of the file ends partway through this block.

## Relationships
- **`src/infrastructure/http/index.ts`**: the module whose `orvalMutator` is mocked. Tests inspect the mock's recorded calls.
- **`src/modules/account/stores/auth.ts`**: `useAccountAuthStore` is the unit under test (`login`, `logout`).
- **`src/modules/account/stores/credential.ts`**: `useCredentialStore` supplies `accessToken`, `mode`, `loadSessionMode()` and `clearSession()`, which the tests use to set up state and assert on it.
- **`src/modules/account/stores/profile.ts`**: `useAccountProfileStore` is imported, and it runs for real with no mock. This visible part of the file doesn't use it directly.
- **`tests/support/unit/wire-modules.ts`**: provides `wireModulesIntoCore`.
- **`tests/support/unit/orval-fixture-schema.ts`**: provides `parseOrvalFixture` and `contractRequest`. The first validates mock answers against the contract.
- **`tests/support/unit/account-view.ts`**: provides the `accountView(user, rules?)` fixture builder.
- **`tests/support/unit/config-answer.ts`**: provides `configAnswer(...)` for building a `GET /config` answer.

## Notes
- The mock deliberately avoids mocking the session store. `login` is coordination, so asserting on the real store checks what the guards read.
- Answers pass through `parseOrvalFixture`, so fixtures are checked against the generated contract. The "no token" test bypasses this on purpose with `mockImplementationOnce(() => Promise.resolve({}))`. That response is impossible under the real contract, and the test pins `getTokenFromResponse`'s own defence.
- In cookie mode the frontend writes no `isAuth` cookie. That hint comes from the backend.
- The `verified: false` expectation relies on the fixture never setting `verifiedAt`.
