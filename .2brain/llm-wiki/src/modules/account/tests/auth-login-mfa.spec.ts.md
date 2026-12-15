---
source: src/modules/account/tests/auth-login-mfa.spec.ts
generated_at: 2026-12-14T10:18:48.248206+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/tests/auth-login-mfa.spec.ts

## Purpose
Unit tests for the union narrowing in `useAccountAuthStore().login()`. They check that an MFA challenge response resolves with the challenge and leaves the session and credential stores untouched. The bug being guarded against stored `undefined` as a token, then 401'd when fetching the profile with it, which locked out every 2FA account. The plain `session` branch is also covered by a single test here. Fuller coverage of that branch lives in `auth-session.spec.ts`.

## Key elements
- `wireModulesIntoCore()`: called at module load to set up module wiring for the tests.
- `vi.mock('@/infrastructure/http')`: replaces `orvalMutator` with a mock. It looks up a canned response in `responses` by the key `"METHOD /url"` and passes it through `parseOrvalFixture`.
- `responses`: a per-test map of canned responses. `beforeEach` creates a fresh Pinia, clears mocks, and defaults `POST /account/login` to `{ token: 'jwt-token' }` and `GET /account` to an `accountView(...)` fixture.
- `requestedUrls()`: returns the URLs the mocked transport received, in call order.
- `MFA_CHALLENGE`: a fixture with `mfaRequired: true`, a `challenge` token, `expiresAt`, an email `methods` entry and `defaultMethod: 'email'`.
- `describe('login — the mfa branch')`, with three tests:
  - `login` resolves with `{ kind: 'mfa', challenge, expiresAt, methods, defaultMethod }`.
  - The only request made is `/account/login`, so the profile is never fetched.
  - `useCredentialStore().accessToken` is `undefined`, `session.viewer` is `undefined` and `session.isAuth` is `false`.
- `describe('login — the session branch')`: a plain account resolves with `{ kind: 'session' }` and `useSessionStore().isAuth` is `true`.

## Relationships
- `src/modules/account/stores/auth.ts`: the system under test, via `useAccountAuthStore().login()`.
- `src/modules/account/stores/credential.ts`: `useCredentialStore().accessToken` is checked to confirm no token was stored.
- `src/infrastructure/http/index.ts`: its `orvalMutator` is mocked, so no real HTTP happens, and the mock's recorded calls are used to inspect the requested URLs.
- `tests/support/unit/wire-modules.ts`: provides `wireModulesIntoCore`.
- `tests/support/unit/orval-fixture-schema.ts`: provides `parseOrvalFixture`, which validates the canned responses.
- `tests/support/unit/account-view.ts`: provides `accountView`, the fixture for `GET /account`.

## Notes
- `wireModulesIntoCore()` runs at module top level, outside any hook.
- The `responses` map is keyed on the uppercased method plus the URL, for example `POST /account/login`.
- The tests return promises instead of using `async`/`await`.
- The session store (`useSessionStore`, imported from `@/infrastructure/session.ts`) is asserted on for `viewer` and `isAuth`.
