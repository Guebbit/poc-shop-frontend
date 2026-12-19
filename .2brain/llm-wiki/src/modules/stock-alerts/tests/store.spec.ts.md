---
source: src/modules/stock-alerts/tests/store.spec.ts
source_sha256: 704a3069dc8a38a5e08bacf9dc685d04b83c1e813e03495bc34e10dca098d88b
context_sha256: 5ccdf6f785cd258bc9db3d06c2a0a7a1db664ec164cf0510c41a402092021b42
generated_at: 2026-12-19T11:48:25.902247+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/stock-alerts/tests/store.spec.ts

## Purpose
Vitest spec for the stock-alerts Pinia store (`useStockAlertsStore`). It covers whole-list replacement from the API, the "already asked" lookup, the shared read that many buttons can trigger, and what happens to in-flight requests when the signed-in person changes. The transport is mocked and everything above it is real.

## Key elements
- **`responses`**: a per-test map of canned replies, keyed by `METHOD /url`. `beforeEach` fills it with:
  - `GET /stock-alerts` and `POST /stock-alerts`, both returning one item (`p1`).
  - `DELETE /stock-alerts/p1`, returning an empty list.
- **`vi.mock('@/infrastructure/http')`**: replaces `orvalMutator` with a router. It builds the key from method and URL, then returns `parseOrvalFixture(method, url, responses[key])` as a resolved promise.
- **`requestedUrls()`**: returns the URLs of all calls the mocked transport received, in order.
- **`beforeEach`**: sets a fresh active Pinia, clears mocks, and resets `responses`.
- **`describe('the stock-alerts store')`** tests:
  - `fetchStockAlerts` replaces `items`, and `isAsked('p1')` is true while `isAsked('p2')` is false.
  - `ask` sends a POST with `productId` in the body (`data: { productId: 'p1' }`). `cancel` sends a DELETE to `/stock-alerts/p1`. Each replaces the list.
  - `ensureStockAlerts` makes only one `/stock-alerts` request across concurrent and later calls.
  - A failed shared read toasts once through `useNotificationsStore().addMessage('down')` and still resolves. The next `ensureStockAlerts` call reads again, so two requests are made in total.
- **`person(id)` / `askedFor(productId)`**: helpers. The first builds a stub `SessionViewer`. The second builds a parsed list fixture holding one request.
- **`describe('the requests of the person who left')`**: a parameterised test (`fetchStockAlerts` and `ask('of-a')`). A request is held pending with `Promise.withResolvers`, and the viewer is switched from `a` to `b` through `useSessionStore().setViewer`. The late response is then resolved. The test expects `items` to be `[]` and `isAsked('of-a')` to be false, so a response that arrives after the person left is discarded.

## Relationships
- `src/modules/stock-alerts/store.ts` is the unit under test (`useStockAlertsStore`).
- `src/infrastructure/http/index.ts` provides `orvalMutator`, which is mocked here and also used to inspect calls.
- `tests/support/stub.ts` provides `asStub`, used to build the `SessionViewer` stub.
- `tests/support/unit/orval-fixture-schema.ts` provides `parseOrvalFixture`, which validates and shapes the canned responses.
- `tests/support/unit/wire-modules.ts` provides `wireModulesIntoCore`, called once at module load before the tests run.
- The spec also uses `useSessionStore` and the `SessionViewer` type from the session module, and `useNotificationsStore` from `@guebbit/vue-toolkit`. Neither store is mocked.

## Notes
- The mock factory refers to `responses`, which is declared with `let` and set in `beforeEach`, so each test must rely on that reset.
- The signed-in-person test returns promise chains instead of using `async`/`await`. It calls `flushPromises()` and `nextTick()` so the viewer change is picked up before the late response resolves.
