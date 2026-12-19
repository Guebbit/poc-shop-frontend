---
source: src/modules/account/tests/session-refresh.spec.ts
source_sha256: 23048549269f6d4b190c3b2101afff49aa18450c79117235781f00ce8878da14
context_sha256: 78ffe1f79088ff3166560c9ba3fdd497306d0802d901c759906735d1dd064a7b
generated_at: 2026-12-19T11:15:18.724067+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/tests/session-refresh.spec.ts

## Purpose
Vitest spec for the 401 → refresh → replay flow. It runs through the real axios interceptor chain against a real HTTP layer (MSW's node interceptor) instead of a stubbed adapter. A broken refresh doesn't throw. It logs the user out later, and neither types nor e2e tests catch that. The tests check that the response interceptor runs, that the replay goes back through the same instance, and that `_refreshed` stops a second refresh round. It complements `tests/unit/infrastructure/http/http.spec.ts`, which covers error normalisation with plain stubs.

## Key elements
- `API` (`http://api.test`): the base URL the axios instance and the handlers share.
- `FRESH_TOKEN`: the token a successful refresh returns. The replay must carry it as `Bearer fresh-token`.
- `EXCLUDED_PATHS`: the endpoints that must never trigger a refresh. They are login, signup, password reset and confirm, 2FA and 2FA send, and login/restore and account restore. The contract marks them `x-no-refresh`, and the generated route table carries that as `noRefresh`. The first test checks that the list matches those rows.
- `ABSOLUTE_EXCLUDED_URL` (`https://api.example.com/account/login`): the same exclusion as an absolute, cross-origin URL. It must be treated like the relative form.
- `Scenario` / `defaultScenario()` / `scenario`: per-test server behaviour, reset to defaults before each case. A case sets only the field it is about. The fields are:
  - `refreshBudget`
  - `refreshOmitsToken`
  - `protectedAccepts`
  - `protectedIdle` (401 `SESSION_IDLE`)
  - `protectedForbidden` (403)
  - `abilitiesForbidden`
  - `idleNeedsToken`
  - `publicPage`
  - `refreshServerError` (500)
  - `heldOrders` and `heldRefresh`: promises that hold the next `/orders` or refresh answer. They make late 401s and a person changing mid-refresh deterministic without timers.
- `requestLog` / `LoggedRequest`: the server's own record of requests, as `METHOD /pathname` plus the `Authorization` header. Assertions read it because a refresh attempt can't be seen from the caller's side.
- `crossOriginHeaders(request)`: echoes the caller's Origin and requested headers as CORS response headers, because MSW 3 doesn't add them and credentialed calls refuse a wildcard.
- `unauthorized(message, headers?)`: builds a 401 response with the standard reject envelope, using `aProblem`.
- `handlers`: the MSW stubs for this file:
  - `POST /account/refresh`: succeeds while the budget lasts, then answers 401. It can also return an empty envelope or a 500.
  - `GET /orders`: the protected route. It answers 401 until the replay carries the fresh token. It can also answer 403, `SESSION_IDLE`, or a public 200.
  - `GET /account`: returns the account and abilities, or 403.
  - A preflight handler for the absolute URL.
  - Every excluded path, each answering 401 "Bad credentials".
  - `DELETE /account/sessions`: a 401 here means an expired access token, not bad credentials, so it must refresh and replay.
- The file's visible content ends partway through a helper that registers the account's credential on the freshly imported session module.

## Relationships
- `tests/support/unit/install-interceptors.ts`: `installInterceptors` is imported to install the interceptors under test.
- `tests/support/unit/msw-server.ts`: provides the shared `server` that `handlers` are registered on before each test.
- `tests/support/unit/fixtures.ts`: `aProblem` builds the error envelopes the handlers return.
- `src/modules/account/stores/credential.ts`: `useCredentialStore` is imported. Per the file's own comment, the helper registers the account's credential on the session module.
- `src/modules/account/module.ts`: a graph neighbour, but nothing in the visible portion of this file interacts with it.
- Other imports (not graph neighbours): `useSessionStore`, `useReauthPromptStore`, `ROUTES` from `@api/routes`, `deleteCookie` from `@guebbit/js-toolkit`, and Pinia (`createPinia`, `setActivePinia`).

## Notes
- The stubbed server is deliberately real, not a mocked axios adapter. Tests that need to know whether a refresh happened should check `requestLog`, not stub the code under test.
- The idle `SESSION_IDLE` answer can be limited to requests that carry a token (`idleNeedsToken`), as the real server does.
- Cross-origin calls from jsdom's XMLHttpRequest need explicit CORS headers and a preflight handler.
