---
source: src/modules/account/tests/session-refresh.spec.ts
source_sha256: c6b02ed19ceddddad2561b488b1697988d565946c71416fcba3ea968b47d1fb5
context_sha256: 78ffe1f79088ff3166560c9ba3fdd497306d0802d901c759906735d1dd064a7b
generated_at: 2026-12-14T10:30:59.273606+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/tests/session-refresh.spec.ts

## Purpose
Vitest spec for the 401 → refresh → replay flow, run through the real axios interceptor chain against MSW's node interceptor rather than a stubbed adapter. A broken refresh doesn't throw. It logs the user out later, which types and e2e tests miss. The tests check that the response interceptor runs, that the replay goes back through the same instance, and that the `_refreshed` flag stops a second round. The file complements `tests/unit/infrastructure/http/http.spec.ts`, which covers error normalisation with plain stubs.

## Key elements
- `API` (`http://api.test`): base URL the axios instance and the handlers share.
- `FRESH_TOKEN`: the token a successful refresh returns. The replay must carry it as `Bearer fresh-token`.
- `EXCLUDED_PATHS` and `ABSOLUTE_EXCLUDED_URL`: endpoints that must never trigger a refresh, such as login, signup, password reset, 2FA and restore. They mirror the contract's `x-no-refresh` marker (`noRefresh` in the generated route table), and the first test holds the list equal to those rows. The absolute URL checks that the exclusion also applies to absolute URLs.
- `Scenario` / `defaultScenario()`: per-test server behaviour. A case sets only the field it is about. Fields include:
  - `refreshBudget`
  - `refreshOmitsToken`
  - `refreshServerError`
  - `protectedAccepts`
  - `protectedIdle` (401 `SESSION_IDLE`)
  - `protectedForbidden` (403)
  - `abilitiesForbidden`
  - `idleNeedsToken`
  - `publicPage`
  - `heldOrders` and `heldRefresh` (promises that hold the next answer, so a late 401 or a mid-refresh change is deterministic without timers)
- `requestLog` / `LoggedRequest`: the server's own record of requests as `METHOD /pathname` plus the `Authorization` header. Assertions read this log because a refresh attempt can't be observed from the caller's side.
- `crossOriginHeaders(request)`: echoes CORS headers so jsdom's XHR accepts cross-origin responses.
- `unauthorized(message, headers?)`: builds the standard 401 reject envelope using `aProblem`.
- `handlers`: MSW stubs registered on the shared server:
  - `POST /account/refresh`: succeeds while the budget lasts, then answers 401.
  - `GET /orders`: the protected route that triggers the flow.
  - `GET /account`: the read that carries abilities.
  - a preflight handler for the absolute URL.
  - 401 responders for every excluded path.
  - `DELETE /account/sessions`: an authenticated route, so a 401 there must refresh and replay.
- A helper that registers the account credential on the session module, the way `main.ts` does at boot. The visible content cuts off before its body.

## Relationships
- `tests/support/unit/install-interceptors.ts`: imported as `installInterceptors` to wire the interceptors under test.
- `tests/support/unit/msw-server.ts`: provides the shared `server` the handlers are registered on.
- `tests/support/unit/fixtures.ts`: provides `aProblem` for building error envelopes.
- `src/modules/account/stores/credential.ts`: `useCredentialStore` is the store the flow reads and updates.
- `src/modules/account/module.ts`: the account module that owns the refresh flow. The visible content doesn't show how this spec uses it.

## Notes
- The `scenario` and `requestLog` globals are reset before every case, and the handlers are registered on the shared MSW server before each test.
- Cross-origin calls to the absolute URL need explicit CORS headers because MSW 3 doesn't add them. Credentialed calls refuse a wildcard, so the caller's origin and headers are echoed.
- `heldOrders` and `heldRefresh` are taken once, then cleared.
- A 401 on an excluded path is treated as a normal business outcome. Refreshing there would add a round trip and could show a misleading session-expired state.
