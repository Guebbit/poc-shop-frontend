---
source: src/modules/observability/tests/use-admin-observability.spec.ts
source_sha256: 0db017207301cc248e9126b2ac7a13c0c76b92e48350696db91d4f1e2614bc41
context_sha256: f25d06597ea2e6bbc1b9ba01fa014060f81df1dffa84d6256dd351d4a3833e4d
generated_at: 2026-12-14T11:48:35.906704+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/observability/tests/use-admin-observability.spec.ts

## Purpose
Unit tests for the `useAdminObservability` composable behind the Admin dashboard. The two observability endpoints are mocked at `@api`. The tests check the composition: each fetcher writes only its own slice of state, and a failing endpoint shows an error message beside the panel that did answer. The audit trail is tested separately in `use-audit-trail.spec.ts`. Loading/error bookkeeping belongs to `useAsyncAction` and is tested in `tests/unit/infrastructure/utils/errors.spec.ts`. This file asserts only the fallback messages the composable configures.

## Key elements
- `HEALTH` and `METRICS`: fixtures typed as `ObservabilityHealth` and `ObservabilityMetricsSummary`. If the contract adds a required field, they fail to compile. `METRICS` includes one figure with a value and one without.
- `vi.mock('@api', ...)`: replaces `getObservabilityHealth` and `getObservabilityMetricsOverview`. Each resolves with `contractResponse(schema, fixture)`, built from the generated `schemas.*Response` schemas.
- `apiFailure(status, message)`: builds the rejection value using `aProblem(status, [{ code: 'STUB_ERROR', message }])`. It is a plain object, not an `Error`, because that is the envelope real API failures arrive in. This keeps a composable that reads its message via `instanceof Error` from passing the tests.
- Test groups:
  - **initial state**: every data and error value is unset (asserted with `toBeUndefined`), and both loading flags are `false`.
  - **fetchHealth**: unwraps the body into `health`, sets `loadingHealth` while in flight, and on failure resolves without rejecting. `errorHealth` gets the API's own message, and `errorMetrics` stays untouched.
  - **fetchMetrics**: unwraps the body into `metrics`. A rejection with no readable message (`{ status: 0 }`) yields the fallback `'admin-page.error-load-metrics'`.
  - **fetchAll**: loads both panels, starts both calls together (both loading flags are `true` immediately), and when metrics fails it keeps `health` populated and sets `errorMetrics`.

## Relationships
- Tests `useAdminObservability` from `../composables/use-admin-observability`, using its `health`, `metrics`, `loadingHealth`, `loadingMetrics`, `errorHealth`, `errorMetrics`, `fetchHealth`, `fetchMetrics` and `fetchAll`.
- Imports `contractResponse` from `tests/support/unit/orval-fixture-schema.ts` to wrap mock responses in the shape the contract schemas declare.
- Imports `aProblem` from `tests/support/unit/fixtures.ts` to build the reject envelope.

## Notes
- `vi.clearAllMocks()` runs in `beforeEach`. Failures are injected with `mockRejectedValueOnce`, so the default resolving mocks apply to the next test.
- Tests return promises (`.then` chains) rather than using `async/await`.
