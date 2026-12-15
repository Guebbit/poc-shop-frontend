---
source: tests/support/e2e/admin-api-task.ts
source_sha256: 6b02b5ccdc006713e996af02be8f0f232bcf38de27a920153910ed8e4f427d7e
context_sha256: 301f45f42dcb2ea859a0cfb05043cfddbf3d5a3764e57f0959fbd6397ae6ecb4
generated_at: 2026-12-14T14:25:15.380754+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/support/e2e/admin-api-task.ts

## Purpose

Provides two Cypress tasks that make backend API calls from Node rather than from the browser. `adminApi` makes an authenticated call as a given account. `guestApi` makes a call with no credential. Running outside the browser means no browser cookie jar is involved. The page's refresh cookie, and which session counts as "current", are left untouched. A "guest" check is also a true guest.

## Key elements

- `AdminApiRequest`: the input shape for `adminApi`. It holds `apiUrl`, `path`, `method`, `email`, `password`, an optional `totpSecret` (for staff accounts that face a 2FA challenge), and an optional JSON `body`.
- `adminApi(request)`: the Cypress task. It logs in, sends the request with `Authorization: Bearer`, and resolves the unwrapped `data` payload. A body-less answer resolves to `null`, because Cypress fails a task that resolves `undefined`.
- `guestApi({ apiUrl, path, method?, headers? })`: the Cypress task for unauthenticated calls. It resolves `{ status, body, headers }`. `body` is `null` when the answer is not JSON, and header names are lower-cased.
- `forgetAdminTokens()`: clears the cached staff bearers and returns `null`. It is meant to be called when the backend's data is restored.
- Internal helpers:
  - `unwrap` parses the response and throws on a non-OK status. The error message includes the status, `title`, `detail` and any `errors`.
  - `loginTokens` posts to `/account/login` with `transport: 'bearer'`. If `mfaRequired` is set and a `totpSecret` is present, it follows with `/account/login/2fa`.
  - `login` returns `token ?? sessionToken ?? ''`.
  - `sendWith` performs the authenticated fetch.
  - `staffTokens` is the module-level `Map` that caches staff bearers.

## Relationships

- `cypress.config.ts`: registers `adminApi` as a task. The header comment also says it sits beside the `deviceLogin` task there. The export `forgetAdminTokens` is presumably wired up there too, though that is not visible in this file.
- `scripts/e2e/totp.ts`: supplies `loginTotpCodeFor(totpSecret, apiUrl)`, which produces the code for the 2FA step.

## Notes

- Customer tokens are fetched on every call. `cy.restore()` reseeds the database between tests and invalidates earlier tokens, and the file chose a cheap extra round-trip over a stale-token retry path.
- Staff bearers are cached by `` `${apiUrl}|${email}` ``. A staff login needs a TOTP code, and the backend accepts each code only once per 30-second step. Without the cache, a spec with many calls would wait on the clock.
- If a cached bearer gets a 401, the call logs in again and retries once.
- If the 2FA login answers 422, the whole login is retried once with a fresh code. The step may already have been used, for example by the backend's own staff sign-in at boot.
- Every non-GET request sends a fresh `Idempotency-Key` (`randomUUID()`). The do-not-retry routes (refund, ship, stock receipt and adjustment) refuse a write without one. Other routes ignore it.
- `unwrap` treats an empty body (204, or the 202 from `POST /tasks`) as `undefined`.
- The cache is only cleared when `forgetAdminTokens` is called or a 401 comes back. A restore that is not followed by that call leaves stale bearers, and they are replaced only on the 401 retry.
