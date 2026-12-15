---
source: tests/unit/infrastructure/http/keepalive.spec.ts
source_sha256: 7364f5e229a8be2adccaf111b46a8fde653557064ad42d1c5ab1cfb08e2d6222
context_sha256: f3aee53747232d7c18eceecf33421717fe382c64e130385a84bab846c6f174f4
generated_at: 2026-12-14T14:46:44.690293+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/infrastructure/http/keepalive.spec.ts

## Purpose
Unit tests for `sendKeepalive`, the one request a page may still make while it is closing. The tests pin down that it uses `fetch` with `keepalive` (axios would die with the page). They also check that it carries whatever the session credential adds, and that it stays silent when nobody is signed in, since such a request could only return a 401.

## Key elements
- `fetchMock`: a `vi.fn` stub of `fetch` that resolves a 200 `Response` for every call. It is installed with `vi.stubGlobal` in `beforeEach`.
- `beforeEach`: creates and activates a fresh Pinia, stubs `fetch`, and sets the axios `instance` base URL to `http://api.test`.
- `afterEach`: calls `vi.clearAllMocks()`.
- Test 1, the happy path: after `signInForTest` with an `authorize` that sets `Authorization: Bearer tok-123`, `sendKeepalive('PATCH', '/cart/items/p1', { quantity: 3 })` must call `fetch` exactly once with:
  - URL `http://api.test/cart/items/p1`
  - method `PATCH`
  - `keepalive: true`
  - `credentials: 'include'`
  - the `Authorization` header from the credential
  - body `JSON.stringify({ quantity: 3 })`
- Test 2: with no signed-in user, `fetch` is never called.
- Test 3: if `fetch` rejects (`Error('gone')`), `sendKeepalive` does not throw, because nobody is left to read the result.

## Relationships
- `tests/support/unit/fake-session.ts`: provides `signInForTest`, which puts the session store into a signed-in state. It optionally takes an `authorize(headers)` hook that simulates what the credential adds to the request headers.

## Notes
- The module under test (`sendKeepalive`) and the axios `instance` (used only to set the base URL) are imported via the `@/infrastructure/http/` path alias.
- Pinia is reset per test, so the signed-in state does not leak between tests.
- The `cookie` mode mentioned in the header comment (credential adds nothing) is not tested directly. Only the bearer-token case is.
- `vi.clearAllMocks()` clears call history but the `fetchMock` implementation stays in place. The `mockReturnValueOnce` rejection in test 3 applies to a single call.
