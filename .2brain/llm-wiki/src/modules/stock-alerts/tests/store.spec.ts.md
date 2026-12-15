---
source: src/modules/stock-alerts/tests/store.spec.ts
generated_at: 2026-12-14T12:57:51.400843+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/stock-alerts/tests/store.spec.ts

## Purpose
Vitest unit spec for the stock-alerts Pinia store (`useStockAlertsStore`). It covers whole-list replacement, the "already asked" lookup, the shared read, and discarding in-flight responses when the signed-in person changes. The transport is mocked and everything above it is real, in the same style as the wishlist store's spec.

## Key elements
- **`responses`**: a map of canned replies keyed by `METHOD /url`. `beforeEach` resets it with entries for `GET /stock-alerts`, `POST /stock-alerts` and `DELETE /stock-alerts/p1`.
- **`vi.mock('@/infrastructure/http')`**: replaces `orvalMutator` with a router. It builds the `METHOD /url` key and returns `parseOrvalFixture(method, url, responses[key])`.
- **`requestedUrls()`**: returns the URLs of every mocked transport call, in call order.
- **`person(id)`**: builds a stub `SessionViewer` with `asStub`.
- **`askedFor(productId)`**: builds a parsed `GET /stock-alerts` fixture holding one request for that product.
- **Store suite** has four tests:
  - `fetchStockAlerts` replaces `items`, and `isAsked` is true only for the returned products.
  - `ask` sends a POST with `{ productId }` in the body, and `cancel` sends a DELETE to `/stock-alerts/p1`. Each replaces the list.
  - `ensureStockAlerts` makes one request when called concurrently and again afterwards.
  - A failed shared read toasts once via `useNotificationsStore().addMessage('down')`. The `Promise.all` still resolves, and the next `ensureStockAlerts` reads again.
- **Person-left suite**: an `it.each` over a read (`fetchStockAlerts`) and an ask (`ask('of-a')`). The test holds the response on a deferred promise and switches the session viewer from `a` to `b` before resolving it. It then asserts `items` is `[]` and `isAsked('of-a')` is false.

## Relationships
- **`src/modules/stock-alerts/store.ts`**: the unit under test (`useStockAlertsStore`).
- **`src/infrastructure/http/index.ts`**: its `orvalMutator` is mocked through `vi.mock` and its calls are inspected in the tests.
- **`tests/support/unit/wire-modules.ts`**: `wireModulesIntoCore()` runs at import time, before the mocks and tests.
- **`tests/support/unit/orval-fixture-schema.ts`**: `parseOrvalFixture` validates the canned responses.
- **`tests/support/stub.ts`**: `asStub` casts the partial viewer objects.

## Notes
- Each test gets a fresh Pinia from `setActivePinia(createPinia())` in `beforeEach`, along with `vi.clearAllMocks()`.
- The ask is expected to carry the product in the POST body, not the URL. A comment in the spec explains that the list is the parent and a request has no URL.
- The person-left test uses `Promise.withResolvers` and `flushPromises`/`nextTick` to order events. Viewer `a` starts the call, viewer `b` replaces `a` while the response is pending, and only then does the response resolve.
- The spec also imports `useSessionStore` and `SessionViewer` from `@/infrastructure/session.ts`, and `useNotificationsStore` from `@guebbit/vue-toolkit`, to drive the viewer change and spy on the error toast.
