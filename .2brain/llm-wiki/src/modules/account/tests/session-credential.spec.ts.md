---
source: src/modules/account/tests/session-credential.spec.ts
source_sha256: 95e86b44e3ae69fbbe0dc9988a6f3cb1f714f5c7bbbba4c531ad1e6bf01489c3
context_sha256: 91a71da409d31069b6c200be3a660bb8aff38c9bc93cf840c3ab765409c27f9f
generated_at: 2026-12-14T10:30:41.273150+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/tests/session-credential.spec.ts

## Purpose
Vitest spec for the `session` credential that the `account` module exposes to the shell (`accountModule.session`). The shell's interceptors and route guard delegate to this credential. The tests use the real credential store, with no transport or mocks.

## Key elements
- `credential`: alias for `accountModule.session`, the object under test. The file notes it is what `main.ts` registers for the shell.
- `outgoing()`: helper that returns an empty `AxiosHeaders`, standing in for an outgoing request's headers.
- `beforeEach`: installs a fresh Pinia (`setActivePinia(createPinia())`) so store state doesn't leak between tests.
- Test cases in `describe('the account session credential')`:
  - **Bearer token:** after `setAccessToken('tok-123')`, `authorize(headers)` sets `Authorization` to `Bearer tok-123`.
  - **Cookie mode:** with `mode = 'cookie'` and `startCookieSession()` called, `authorize` adds no `Authorization` header and `hasSession()` is `true`. The browser carries the session cookie.
  - **`hasSession()`:** `false` on a fresh store, `true` once an access token is set.

## Relationships
- `src/modules/account/module.ts`: default export `accountModule`; the spec exercises its `session` member, specifically `authorize(headers)` and `hasSession()`.
- `src/modules/account/stores/credential.ts`: `useCredentialStore` is used directly to set up state. It provides `setAccessToken`, `startCookieSession` and the `mode` field. The test uses the real store.

## Notes
- The cookie-mode test sets `mode = 'cookie'` directly on the store before calling `startCookieSession()`.
- The test names mention a session being granted via a token or a cookie session. Only those two paths are covered.
