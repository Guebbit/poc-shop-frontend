---
source: src/modules/account/tests/auth-session.spec.ts
source_sha256: 9340e4b8a7572834ebf41d4b26596113b19ddd43130fbbfde6a08363c9fd665b
context_sha256: 281d75651c1c9549dc07a8b06dc58826306052ad2aa86983a15d393d58bb1fa0
generated_at: 2026-12-14T10:19:14.128802+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/tests/auth-session.spec.ts

## Purpose
Unit tests for the account auth store's session flows: `login`, `logout`, `logoutEverywhere` and the password-reset request. Only the HTTP transport (`orvalMutator`) is mocked, with answers keyed by request URL. The generated client and the session, profile and credential stores all run for real. That lets the tests assert against the same session state the router guards read. `signup` is covered separately in `auth-signup.spec.ts`.

## Key elements
- **`vi.mock('@/infrastructure/http')`**: replaces `orvalMutator` with a function that builds a `METHOD /path` key and resolves `parseOrvalFixture(method, url, responses[key])`. Unknown endpoints resolve to `undefined`.
- **`responses`**: per-test table of endpoint answers, rebuilt in `beforeEach`. Defaults cover `POST /account/login`, `GET /account`, the password reset and confirm endpoints, `POST /account/logout` and `DELETE /account/sessions`. A test overrides a single entry to change one answer.
- **`USER`**: the representative user record (`ada`, role `customer`) used throughout.
- **`requestedUrls()`**: returns the URLs passed to the mocked transport, in call order.
- **`beforeEach`**: sets a fresh Pinia, calls `resetConfig()`, clears mocks and resets `responses`.
- **`describe('login')`** covers:
  - Token storage, and adopting the account view from the login answer with no extra call.
  - Cookie mode: no token is held, and the user is signed in from the login answer alone.
  - A fresh tab whose boot-time `loadSessionMode()` returned cookie mode.
  - The remember checkbox maps to `remember: 'long'`, and no tier is sent otherwise.
  - The published `viewer` projection (`id`, `email`, `role`, `verified`) and `isAuth`.
  - Concrete `can()` rules for an admin, with no wildcard.
  - Rules are dropped on `clearSession()`.
  - A fallback `GET /account` when the login answer has no account view.
  - A login response without a token leaves the session anonymous.
- **`describe('logout')`**: checks that logout calls `/account/logout` and clears the token and `viewer`. The visible part of the file ends partway through this block.

## Relationships
- `src/infrastructure/http/index.ts`: supplies `orvalMutator`, which is mocked and inspected for request URLs and bodies.
- `src/modules/account/stores/auth.ts`: the store under test (`useAccountAuthStore`).
- `src/modules/account/stores/credential.ts`: `useCredentialStore` is used for the token, the `mode` and `loadSessionMode()`. It is also used for `clearSession()`.
- `src/modules/account/stores/profile.ts`: `useAccountProfileStore` is imported. Its role in the visible tests is not shown.
- `tests/support/unit/wire-modules.ts`: `wireModulesIntoCore()` is called at load time so the modules connect to the core.
- `tests/support/unit/orval-fixture-schema.ts`: `parseOrvalFixture` builds the mocked responses and `contractRequest` is imported.
- `tests/support/unit/account-view.ts`: `accountView(user, rules?)` builds account-view fixtures.
- `tests/support/unit/config-answer.ts`: `configAnswer()` builds the `GET /config` answer used in the cookie-mode boot test.
- It also uses `useSessionStore` and `resetConfig` from `@/infrastructure`, and `@api/schemas`.

## Notes
- The "no token" test deliberately bypasses `parseOrvalFixture` with `mockImplementationOnce(() => Promise.resolve({}))`. It checks `getTokenFromResponse`'s own defence against a response the real contract could not produce.
- The tests return promises (`.then` chains) instead of using `async`/`await`.
- The `isAuth` hint cookie is written by the backend. A test asserts that the frontend writes none.
- Admin test fixtures publish concrete rules. An unrestricted tenant role must not gain platform-level abilities such as reading `ObservabilitySnapshot`.
