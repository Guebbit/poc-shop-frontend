---
source: tests/unit/infrastructure/observability/store-faro.spec.ts
generated_at: 2026-12-19T12:21:32.599132+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/infrastructure/observability/store-faro.spec.ts

## Purpose
Unit tests for the Faro-enabled half of `src/infrastructure/observability/store.ts`. The companion `observability.spec.ts` covers the disabled state. This file covers the repo's own mapping: the config object passed to `initializeFaro`, the one-shot init promise, consent handling, and error normalisation. Both Grafana SDKs are mocked at the module boundary, so the tests assert only this repo's arguments and never the SDKs' behaviour.

## Key elements
- **Mocks of `@grafana/faro-web-sdk` and `@grafana/faro-web-tracing`**:
  - `initializeFaro` returns `fakeFaro`, which has `api.pushError`, `instrumentations.add/remove`, `pause` and `unpause`.
  - Each instrumentation class is replaced by `namedInstrumentation(name)`, a `vi.fn` function expression that sets `this.name`.
  - `TracingInstrumentation` pushes its constructor options into `tracingOptions`.
- **`beforeEach` / `afterEach`**:
  - Install a fresh Pinia.
  - Reset `tracingOptions`.
  - Stub env vars: `VITE_FARO_URL`, `VITE_FARO_APP_NAME`, `VITE_FARO_APP_VERSION`, `VITE_FARO_ENVIRONMENT`, `VITE_API_URL`, and an empty `VITE_UMAMI_WEBSITE_ID`.
  - `vi.clearAllMocks()` after each test.
- **`bootInstrumentations()`**: reads the instrumentation names from the last `initializeFaro` call.
- **`describe('Faro before consent')`**:
  - Faro is not loaded while consent is unknown or denied.
  - The boot instrumentation list is Errors, Console, CSP, View, WebVitals, Performance and Tracing, with no Navigation.
  - Session tracking is disabled, and nothing is written to `sessionStorage`.
- **`describe('setFaroConsent')`**:
  - Consent boots Faro once and calls `unpause`.
  - A second grant is idempotent.
  - Withdrawal calls `pause` and never touches `instrumentations.add` or `remove`.
  - Re-consent unpauses without a second boot.
  - A withdrawal that lands while Faro is still loading pauses and never unpauses.
  - It is a no-op when `VITE_FARO_URL` is empty.
- **`describe('initFaro')`**:
  - Resolves `true` and sets `faroReady`.
  - Passes `url`, `app` (name, version, environment) and `ignoreUrls` to the SDK.
  - Tracing's `propagateTraceHeaderCorsUrls` matches the API origin and not other origins.
  - Concurrent callers share one init.
  - A failed attempt resolves `false` without throwing, and the next call retries.
  - Resolves `false` when no collector is configured.
  - `beforeSend` is `stripTokensFromTelemetry`.
- **`describe('stripSensitiveUrlParts')`**: the visible part begins with a test that the query string and fragment are dropped from an absolute URL. The rest of that block is not shown here.

## Relationships
- The module under test is `@/infrastructure/observability/store.ts`, which supplies `useObservabilityStore`, `stripSensitiveUrlParts` and `stripTokensFromTelemetry`. It is not one of the graph neighbors.
- `tests/support/stub.ts` provides `asStub`, used to type the mocked `initializeFaro` call arguments.
- `tests/support/unit/fixtures.ts` provides `aProblem`.
- `scripts/eslint/no-hover-only.ts` and `scripts/eslint/template-elements.ts` are lint-rule neighbors. The visible code does not call them. The comments cite a lint rule that rejects classes holding only a field or a constructor, which is why the mocks use function expressions.

## Notes
- The mocks use function expressions, not classes or arrows. Lint rejects classes with only a constructor or field, and arrows cannot be called with `new`.
- `tracingOptions` is filled from inside the mock body rather than at factory time. `vi.mock` is hoisted, so reading it at factory time would hit the temporal dead zone.
- `vi.dynamicImportSettled()` is used instead of `flushPromises` to wait for the real dynamic imports that Faro boots through.
- `faroInstrumentations.remove` is asserted to never be called. The SDK's `remove` only removes the last instrumentation added, so withdrawal pauses the transport instead.
- The retry-after-failure test guards a past bug. `faroInitPromise` was cached even when it rejected, which blocked retries for the rest of the session.
- Token stripping matters because one-time email tokens arrive as `?token=` query parameters and are the only credential for their action.
