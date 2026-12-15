---
source: src/modules/stats/tests/store.spec.ts
source_sha256: c4027865eef6fee208e31af4df3d2846e2675b6b918695a3e34dc147c1970eb0
context_sha256: 33f3231c207a1920a5e0bfc3dbeb9fb8f0400a193f1b0ef96d26ea053d328892
generated_at: 2026-12-14T12:54:50.454717+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/stats/tests/store.spec.ts

## Purpose
Unit tests for the stats Pinia store (`useStatsStore`). The HTTP layer (`orvalMutator`) is mocked as a router keyed on `METHOD /url`, and every canned answer is validated against the API contract's schemas. A fixture that drifts from the spec therefore fails here. The tests pin two things: one dashboard load fires every block with the period's days, and each block's answer is held exactly as the API returned it.

## Key elements
- **`vi.mock('@/infrastructure/http')`**: replaces `orvalMutator` with a function that looks up `responses["METHOD url"]`.
  - A missing key rejects with a 404 `aProblem` (`NOT_FOUND`), like an unknown route.
  - A present key resolves through `parseOrvalFixture(method, url, answer)`.
- **`responses`**: the per-test canned answers, rebuilt in `beforeEach`. It covers `GET /stats/sales`, `products`, `categories`, `payments`, `operations`, `customers`, `pipeline` and `products/p1`.
- **`PERIOD`, `LIMITS`, `figures(totalSales)`**: shared fixture builders. The period is Europe/Rome, 2026-10-01 to 2026-10-07. The limits are `maxRangeDays: 731` and `maxBuckets: 400`. `figures` returns a full set of contract-required fields.
- **`parametersOf(url)`**: returns the `params` of the first mocked request for that URL.
- **`person(id)`**: builds a `SessionViewer` stub through `asStub`.
- **Test groups:**
  - *the period ceilings*: `store.limits` starts undefined and is filled from the answers that carry it, with no call to `/stats/limits`. A product series also sets it.
  - *loadDashboard*:
    - It populates `sales`, `products`, `categories`, `paymentMix`, `operations`, `customers` and `pipeline`.
    - It sends `from`, `to` and `interval` to sales. Products gets `from`, `to` and `limit: 10`.
    - The pipeline request carries no params, because it is a snapshot of now.
    - It rejects with `status: 404` when one block fails.
  - *loadProductSales*: reads `/stats/products/p1` with the period, returns the series and sets `store.productSeries`.
  - *the figures of the person who left*: store data is cleared when the session viewer changes to a different id.

## Relationships
- Tests `useStatsStore` from `src/modules/stats/store.ts`.
- Mocks `orvalMutator` from `src/infrastructure/http/index.ts` and inspects its recorded calls.
- Uses `tests/support/unit/wire-modules.ts` (`wireModulesIntoCore()`, called at import time).
- Uses `tests/support/unit/orval-fixture-schema.ts` (`parseOrvalFixture`) to validate fixtures against the contract.
- Uses `tests/support/unit/fixtures.ts` (`aProblem`) for the 404 rejection.
- Uses `tests/support/stub.ts` (`asStub`) for viewer stubs.

## Notes
- A failed block makes `loadDashboard` reject as a whole, so the page can report the failure.
- Session reset test: setting the same id with a different email (a refresh) keeps `sales` and `limits`. Switching to a different id clears all stores, including `productSeries` and `limits`.
- The reset test awaits `nextTick()` after each `setViewer`, since the store reacts to the session change asynchronously.
- The `eslint-disable` on the rejection is deliberate: the API's error envelope is this client's rejection contract.
