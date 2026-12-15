---
source: tests/unit/infrastructure/http/step-up.spec.ts
source_sha256: 4ef003c1fd3a1389ecc75ec8a51e4f94fd57bf1e08ffdf28848e1e370c79e929
context_sha256: 182c8ff9fa52c9ff44b3250baacd68c054a1e1fe4c0a5193b94c2ce2234fcac9
generated_at: 2026-12-14T14:47:55.704000+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/infrastructure/http/step-up.spec.ts

## Purpose
Unit tests for the `REAUTH_REQUIRED` step-up flow in the HTTP layer. The tests run requests through the real interceptor chain against an MSW stub server. A broken park-and-retry would not throw. It would leave a request hanging, or let an old-password request go through without a step-up, so the tests check the observable request sequence instead. `ReauthDialog.vue` is not mounted. The dialog's outcome is driven directly through `useReauthPromptStore()`. The file is marked `// requires-module: account`.

## Key elements
- **`handlers`**: MSW handlers registered before each test:
  - `POST /checkout` answers with a `REAUTH_REQUIRED` 401 or success, depending on `scenario`. It can be held on a promise (`hold`), and it can fail the replay with a given status (`replayStatus`, returning a `REPLAY_FAILED` problem).
  - `GET /orders` always answers with a plain `UNAUTHORIZED` 401.
  - `GET /export` returns CSV, or a `REAUTH_REQUIRED` problem as JSON for a blob-typed request.
- **`scenario`, `requestLog`, `demandedMethods`**: Module-level state reset in `beforeEach`. `scenario.requiresReauth` is flipped to `false` mid-test to simulate a successful reauth. `demandedMethods` is added to `details.methods` in the 401 body.
- **`reauthProblem()` / `reauthRequired()`**: Build the 401 problem body (`details.maxAge: 300`, optional `methods`) using `aProblem`.
- **`loadHttp()`**: Calls `vi.resetModules()`, stubs `VITE_API_URL`, imports a fresh `@/infrastructure/http`, and calls `installInterceptors()`.
- **`registerAccountCredential()`**: Registers the account module's session credential on the fresh session module. This covers the cookie-mode case, where `onUnauthorized` must not pre-empt the step-up.
- **`routes()`, `timesRequested()`, `waitForPrompt()`**: Helpers that read the request log and poll with `vi.waitFor` until the step-up prompt store reports it is open.
- **Tests visible in the `describe` block:**
  - The request is parked, the prompt opens, and the request is replayed after `resolveStepUp()`.
  - A `REAUTH_REQUIRED` body that arrives as a Blob is read, and the download is replayed.
  - `requiredMethods` reflects `details.methods`, and is `[]` when the 401 names none or no prompt is open.
  - Two concurrent 401s share one prompt, and both are replayed (4 requests in total).
  - `rejectStepUp()` rejects the parked request with a `REAUTH_REQUIRED` error and does not replay it.
  - With `it.each([422, 503])`, a replay failure surfaces the replay's own status and error, not the old `REAUTH_REQUIRED`.
  - A test that the replay is not retried a second time when it still demands a fresh session (the body is cut off in the provided content).

## Relationships
- `tests/support/unit/install-interceptors.ts`: `installInterceptors()` is called after each fresh import of the http module to wire up the real interceptor chain.
- `tests/support/unit/msw-server.ts`: Supplies the shared MSW `server`. This file adds its handlers to it in `beforeEach`.
- `tests/support/unit/fixtures.ts`: `aProblem(status, errors)` builds the problem-JSON bodies.

## Notes
- Each test starts with `loadHttp()` and a new Pinia (`setActivePinia(createPinia())`), so state doesn't leak between tests.
- `waitForPrompt()` uses `vi.waitFor` because the interceptor's `requestStepUp()` runs at least one microtask after the mocked 401. A bare `Promise.resolve().then()` is not reliably late enough.
- The tests use promise chains (`.then`) rather than `async`/`await`.
