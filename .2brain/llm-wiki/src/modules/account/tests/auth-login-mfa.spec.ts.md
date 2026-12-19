---
source: src/modules/account/tests/auth-login-mfa.spec.ts
source_sha256: 11199c0907f9eda532c4ec3503d5b208d69279f0b1b4c26a9de9df0afa044863
context_sha256: db7a4e18ffa95019d78c88a233ed7488bbd337bd453ac4166b2b7e57c61263bb
generated_at: 2026-12-19T11:11:14.468755+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/tests/auth-login-mfa.spec.ts

## Purpose
Unit tests for the union narrowing in `useAccountAuthStore().login()`. When the login response is an MFA challenge, `login()` must resolve with the challenge and must not touch the session store or the profile store. The bug these tests guard against: the store saved `undefined` as a token, then got a 401 fetching the profile with it, which locked every 2FA account out. The plain `session` branch is covered mainly in `auth-session.spec.ts`. This file focuses on telling the two branches apart.

## Key elements
- **`responses`**: a per-test map from `"METHOD /url"` to a canned response. `beforeEach` resets it to a plain-session default: `POST /account/login` returns `{ token }` and `GET /account` returns an `accountView(...)`.
- **`vi.mock('@/infrastructure/http')`**: replaces `orvalMutator` with a mock. The mock looks up `responses[key]` and passes it through `parseOrvalFixture(method, url, ...)`.
- **`requestedUrls()`**: returns the URLs of every request the mocked transport received, in call order.
- **`MFA_CHALLENGE`**: a fixture with `mfaRequired`, `challenge`, `expiresAt`, `methods` (one email method) and `defaultMethod`.
- **`describe('login — the mfa branch')`** has three tests:
  - `login()` resolves with `{ kind: 'mfa', challenge, expiresAt, methods, defaultMethod }`, echoed from the response.
  - Only `/account/login` is requested, so the profile is never fetched.
  - `useCredentialStore().accessToken` is `undefined`, and `session.viewer` is `undefined`. `session.isAuth` is `false`.
- **`describe('login — the session branch')`**: a plain account resolves with `{ kind: 'session' }` and `useSessionStore().isAuth` is `true`.

## Relationships
- `src/modules/account/stores/auth.ts`: the subject under test, via `useAccountAuthStore().login()`.
- `src/modules/account/stores/credential.ts`: `useCredentialStore().accessToken` is read to confirm no token was stored on the MFA branch.
- `src/infrastructure/http/index.ts`: its `orvalMutator` is mocked, and the tests read the mock's recorded calls to see which URLs were requested.
- `tests/support/unit/wire-modules.ts`: `wireModulesIntoCore()` is called at module load, before the tests run.
- `tests/support/unit/orval-fixture-schema.ts`: `parseOrvalFixture` is applied to each canned response inside the mock.
- `tests/support/unit/account-view.ts`: `accountView()` builds the default `GET /account` response.

## Notes
- Each test sets up a fresh Pinia with `setActivePinia(createPinia())` and calls `vi.clearAllMocks()`.
- The tests return promises (`.then(...)`) rather than using `async/await`.
- The session store (`useSessionStore()`) is also imported and asserted on for `viewer` and `isAuth`.
- The default `GET /account` response exists because, per the file's comment, the session store fetches the caller's rules for every identified viewer. Any spec that logs someone in needs an answer for it.
