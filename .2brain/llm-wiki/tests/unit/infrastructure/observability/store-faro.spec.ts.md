---
source: tests/unit/infrastructure/observability/store-faro.spec.ts
<<<<<<< HEAD
source_sha256: a0bb054baf2048dbc4a392017e9157cbabb550d48d19e09a372add3f98d706c9
context_sha256: fa8691e85ba35c07eed252b365477419518933de666ab876cecbcb54dc1ccfb6
generated_at: 2026-12-14T14:48:57.909560+00:00
=======
generated_at: 2026-12-19T06:39:38.882468+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# tests/unit/infrastructure/observability/store-faro.spec.ts

## Purpose
<<<<<<< HEAD
Unit tests for the Faro-enabled half of `src/infrastructure/observability/store.ts`. The disabled state is covered elsewhere (`observability.spec.ts`). This file covers the repo's own mapping: the config passed to `initializeFaro`, the one-shot init promise, consent handling, and error normalisation. Both Grafana SDKs are mocked at the module boundary, so only this repo's arguments and behaviour are asserted, never the SDKs'.

## Key elements
- **`faroApi` / `faroInstrumentations` / `fakeFaro`**: spied stand-ins for the object `initializeFaro` returns (`api.pushError`, `instrumentations.add/remove`, `pause`, `unpause`).
- **`initializeFaro`**: `vi.fn` returning `fakeFaro`. It is wired into the `vi.mock('@grafana/faro-web-sdk')` factory.
- **`namedInstrumentation(name)`**: builds a mock instrumentation constructor, as a function expression rather than a class (a lint rule rejects classes holding only a field or constructor). It lets specs read back which instrumentations were built.
- **`vi.mock('@grafana/faro-web-tracing')`**: a mock `TracingInstrumentation` that pushes its constructor options into `tracingOptions`.
- **`bootInstrumentations()`**: returns the instrumentation names from the last `initializeFaro` call.
- **`beforeEach` / `afterEach`**: sets a fresh Pinia and stubs the `VITE_FARO_*`, `VITE_API_URL` and `VITE_UMAMI_WEBSITE_ID` env vars. `afterEach` calls `vi.clearAllMocks()`.
- **Test groups**:
  - `Faro before consent`: Faro is not loaded without consent. It boots with errors, console, CSP, view, web-vitals, performance and tracing instrumentations, and no navigation. Session tracking is disabled and nothing is written to `sessionStorage`.
  - `setFaroConsent`:
    - Consent boots Faro once and unpauses the transport.
    - Repeated grants are idempotent.
    - Withdrawal pauses the transport and never calls `instrumentations.add` or `remove`.
    - Re-granting unpauses without booting twice.
    - A withdrawal that lands during loading pauses and never unpauses.
    - It is a no-op when the URL is unset.
  - `initFaro`:
    - Resolves `true` and sets `faroReady`.
    - Passes `url`, `app` and `ignoreUrls` from env.
    - Propagates trace headers to the API origin via a regex.
    - Initialises once under racing callers.
    - Resolves `false` on failure and retries on the next call.
    - Resolves `false` with no collector URL.
    - Passes `stripTokensFromTelemetry` as `beforeSend`.
  - `stripSensitiveUrlParts`: starts after the visible portion of the file, which strips the query string and fragment from URLs.
- **Imports under test**: `useObservabilityStore`, `stripSensitiveUrlParts`, `stripTokensFromTelemetry`.

## Relationships
- Imports `asStub` from `tests/support/stub.ts` to type the mock call arguments in `bootInstrumentations()`.
- Imports `aProblem` from `tests/support/unit/fixtures.ts`, a fixture builder.
- `scripts/eslint/no-hover-only.ts` and `scripts/eslint/template-elements.ts` are not referenced in the visible content. The lint rationale for function expressions over classes in mocks is mentioned in comments without naming a rule file.

## Notes
- `vi.mock` is hoisted, so the tracing mock reads its options inside the constructor body rather than at factory time. Otherwise it would hit the temporal dead zone on `tracingOptions`.
- Specs that assert "nothing happened" use `vi.dynamicImportSettled()` instead of `flushPromises`, because the store boots Faro through real dynamic imports, which one macrotask may not cover.
- Withdrawal of consent pauses the transport rather than removing instrumentations. The SDK's `remove` only removes the last instrumentation added.
- A failed init must not be cached. A rejected `faroInitPromise` once blocked every later retry for the whole session.
- The trace-header pattern exists so the browser sends `traceparent` to the API, which joins front-end and back-end traces.
- The `beforeSend` hook keeps one-time email `?token=` credentials out of telemetry.
=======
Unit tests for the Faro-enabled half of `src/infrastructure/observability/store.ts`. A sibling spec, `observability.spec.ts`, covers the disabled state. This file covers the repo's own mapping: the config passed to `initializeFaro`, the one-shot init promise, consent handling and telemetry sanitising. Both Faro SDKs are mocked at the module boundary, so the tests assert only this repo's arguments and never the SDKs' behaviour.

## Key elements
- **Mocks**
  - `vi.mock('@grafana/faro-web-sdk')` replaces `initializeFaro` and the seven instrumentation classes. A `namedInstrumentation(name)` helper builds each one as a `vi.fn` function that sets `this.name`, so tests can read back which instrumentations were built.
  - `vi.mock('@grafana/faro-web-tracing')` stubs `TracingInstrumentation`. It pushes its constructor options into the `tracingOptions` array.
  - `fakeFaro` is the object `initializeFaro` returns. It has `api.pushError`, `instrumentations.add/remove`, `pause` and `unpause`.
- **`beforeEach` / `afterEach`**
  - `beforeEach` sets a fresh Pinia and stubs the env vars `VITE_FARO_URL`, `VITE_FARO_APP_NAME`, `VITE_FARO_APP_VERSION`, `VITE_FARO_ENVIRONMENT`, `VITE_API_URL` and `VITE_UMAMI_WEBSITE_ID`. It also clears `tracingOptions`.
  - `afterEach` calls `vi.clearAllMocks()`.
- **`bootInstrumentations()`** returns the instrumentation names from the last `initializeFaro` call.
- **`describe('Faro before consent')`** checks that:
  - Faro is not loaded while consent is denied or unknown.
  - Boot uses Errors, Console, CSP, View, WebVitals, Performance and Tracing, with no Navigation.
  - `sessionTracking` is disabled and nothing is written to `sessionStorage`.
- **`describe('setFaroConsent')`** checks that:
  - Consent boots Faro once and calls `unpause`.
  - A repeated grant is idempotent.
  - Withdrawal calls `pause` and never touches `instrumentations.add` or `instrumentations.remove`.
  - Re-granting unpauses without a second boot.
  - A withdrawal that lands while Faro is still loading pauses and never unpauses.
  - The call is a no-op when `VITE_FARO_URL` is empty.
- **`describe('initFaro')`** checks that:
  - It resolves `true` and sets `faroReady`.
  - The config passes `url`, `app` and `ignoreUrls`.
  - `propagateTraceHeaderCorsUrls` matches the API origin and no other origin.
  - Concurrent calls share a single init.
  - A failed init resolves `false` without throwing and is retried on the next call.
  - It resolves `false` when no collector is configured.
  - `beforeSend` is `stripTokensFromTelemetry`.
- **`describe('stripSensitiveUrlParts')`** starts the tests for the URL-sanitising helper. The rest of the file is not shown here.

## Relationships
- Imports `useObservabilityStore`, `stripSensitiveUrlParts` and `stripTokensFromTelemetry` from the store module under test (`src/infrastructure/observability/store.ts`, imported through the `@/` alias).
- Imports `asStub` from `tests/support/stub.ts` to type the `initializeFaro` mock call arguments.
- Imports `aProblem` from `tests/support/unit/fixtures.ts`. In the visible portion it is not yet used.
- `scripts/eslint/no-hover-only.ts` and `scripts/eslint/template-elements.ts` are not imported by this file. The mock comments mention a lint rule that rejects classes holding only a field or a constructor, which is why the mocks are written as `function` expressions.

## Notes
- `vi.mock` is hoisted above `tracingOptions`. The tracing mock therefore reads its options inside the constructor body, not at factory time, to avoid a temporal-dead-zone error.
- The tests use `vi.dynamicImportSettled()` rather than `flushPromises`, because the store boots Faro through real dynamic imports and one macrotask may not be enough.
- `faroInstrumentations.remove` is asserted never to be called. The SDK's `remove` only removes the last instrumentation added, so withdrawing consent pauses the transport instead.
- Token stripping matters because one-time email tokens arrive as `?token=` query params and are the only credential for their action.
>>>>>>> core
