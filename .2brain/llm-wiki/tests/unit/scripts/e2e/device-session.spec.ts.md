---
source: tests/unit/scripts/e2e/device-session.spec.ts
source_sha256: e2c276ced1dae1daad9a7c035df4f0ef415abe089de75dae4127a925100b8c3b
context_sha256: ebf00cbeaf9a99fdbd183a2c22d43066482d7df267e856e80e8302d6fed63d8e
generated_at: 2026-12-14T14:59:23.027679+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/scripts/e2e/device-session.spec.ts

## Purpose
Vitest unit tests for `scripts/e2e/device-session.ts`, a helper that models a second device with its own session cookie, in either `jwt` or `cookie` session mode. `fetch` is stubbed with hand-built responses, so the tests check what the device keeps and sends (which cookie, when its token rotates), not real network behavior.

## Key elements
- `answer(status, body, cookies)`: builds a `Response` with a JSON body (or none when `body` is `null`) and one `Set-Cookie` header per cookie.
- `stubFetch(...responses)`: replaces global `fetch` via `vi.stubGlobal`, returns queued responses in order, and returns a `calls` array of `{ url, init }` for assertions.
- `modeAnswer(mode)`: the `GET /config` response `{ session: { mode } }`.
- `device` / `cookieDevice`: fixture `Device` objects. The `jwt` one has an access token plus a refresh cookie. The `cookie` one has an empty token and only `__Host-session=ses_abc`.
- Test groups:
  - `sessionCookieFrom`: extracts `__Host-session=...` from several `Set-Cookie` headers with attributes dropped. Returns `null` if the cookie is absent or cleared (empty value).
  - `deviceLogin`: reads the mode from config, then logs in. In `jwt` mode it keeps the token and refresh cookie. In `cookie` mode it keeps only the cookie. It throws on an unknown mode (`no known mode`), a refused login (`a@b.c got 401`), or an MFA challenge with no token (`no token`).
  - `deviceRefresh`: in `jwt` mode it posts its own cookie to `/account/refresh` and returns the rotated device. In `cookie` mode it calls `GET /account` instead, because there is no refresh endpoint, and returns the device unchanged. A 401 is returned as `{ status, device }` with the device unchanged, not thrown.
  - `deviceRequest`: sends a `Bearer` token plus the cookie and a JSON body. In `cookie` mode it sends only the cookie (plus `Content-Type`). Non-2xx statuses, empty bodies and non-JSON bodies come back as data (`body: null`), not as exceptions.

## Relationships
- Imports `deviceLogin`, `deviceRefresh`, `deviceRequest`, `sessionCookieFrom` and the `Device` type from `scripts/e2e/device-session.ts`, the only module under test.
- `tests/unit/scripts/contracts/shared-rules.spec.ts` is a graph neighbor. This file doesn't import it or reference it directly.

## Notes
- `stubFetch` shifts responses off a queue, so each test must supply exactly the responses the code under test will consume. `deviceLogin` consumes two (config, then login), except in the unknown-mode test, which supplies one.
- The stub is never restored in this file, so it relies on Vitest config for `fetch` cleanup, such as `unstubGlobals`.
