---
source: scripts/e2e/device-session.ts
source_sha256: dc860408cf3ad9ed2bac0be4187bd68697b40a292d57ea976929813df7ef6c06
context_sha256: 17d1c8654fdcceee668aab245cebc1e8095cc137aa023bf2868ca19f5801a2c3
generated_at: 2026-12-14T09:35:41.983598+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/e2e/device-session.ts

## Purpose
Creates a "second device" for end-to-end journeys, entirely server-side. It logs in with Node `fetch` and keeps its own session cookie (and, in `jwt` mode, access token), so the Cypress page's own session is untouched. The kept cookie lets a spec prove that a logout-everywhere or password reset really revoked the device, because a later refresh fails. It is free of Cypress and sits outside `tests/support/e2e/`, so the unit suite can test it without a browser.

## Key elements
- `SessionMode` (`'jwt' | 'cookie'`): the deployment's `NODE_SESSION_MODE`, read from `GET /config`.
- `Device`: a plain value holding `apiUrl`, `mode`, `token` (empty in `cookie` mode) and `cookie` (`__Host-session=<credential>`).
- `DeviceResponse`: `{ status, body, device }`. A non-2xx status is returned as data, not thrown.
- `DeviceCredentials` / `DeviceRequest`: the input shapes for login and request.
- `deviceLogin(credentials)`: reads the session mode, posts `/account/login`, and answers a two-factor challenge via `/account/login/2fa` when `totpSecret` is given. It returns a `Device`, and throws if the login is refused or yields no cookie (or, in `jwt` mode, no token).
- `deviceRefresh(device)`: in `jwt` mode, `POST /account/refresh`. In `cookie` mode there is no refresh endpoint, so it calls `GET /account`, which is 200 while the session lives and 401 once revoked. It returns the status, body and a device updated with any rotated token or cookie.
- `deviceRequest({ device, path, method, body })`: an authenticated call that sends the bearer token (when present) and the cookie, with an optional JSON body. It always returns the device unchanged.
- `sessionCookieFrom(headers)`: extracts `__Host-session=<value>` from `Set-Cookie`, or `null` if it is absent or empty (a logout clears it).
- Internal helpers: `tokenIn`, `parseJson`, `jsonOf`, `readSessionMode`, `answerChallenge`, `afterAnswer`.

## Relationships
- `scripts/e2e/totp.ts`: `loginTotpCodeFor(secret, apiUrl)` supplies the code for the 2FA step in `deviceLogin`.
- `cypress.config.ts`: holds the task wiring that exposes these functions to specs, per the file header.
- `tests/support/e2e/harness.ts`, `steps.ts`, `security-steps.ts`: support code that connects to this file through the dependency graph. The file itself says only that the task wiring lives in `cypress.config.ts`.
- The journey specs `ac12-my-privacy-choices-stick`, `ac17-copied-session-cookie`, `ac25-what-i-agreed-to` and `cu23-the-days-run-out` are consumers. Per the file header, the journeys assert on refresh and session-revocation results.
- `tests/unit/scripts/e2e/device-session.spec.ts`: the unit tests for this module.

## Notes
- It is stateless. The spec holds the `Device` and passes it into each call, so two devices are just two values, and nothing is stored in the Cypress node process.
- `deviceRequest` deliberately returns the old device. A logout clears the cookie, and keeping the old one lets a spec show that refreshing with it is now refused.
- `cookie` mode issues no token, so `deviceLogin` sets `token` to `''` and `deviceRequest` omits the `Authorization` header.
- `answerChallenge` clones the response before reading it, and passes a non-challenge response (or a call with no secret) through unchanged.
- `getSetCookie()` is used instead of `get('set-cookie')` so each `Set-Cookie` header is handled separately.
- `parseJson` returns `null` for an empty or non-JSON body, such as a proxy's HTML error page.
