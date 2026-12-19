---
source: tests/unit/infrastructure/utils/use-blocking-error.spec.ts
generated_at: 2026-12-19T12:24:24.012553+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/infrastructure/utils/use-blocking-error.spec.ts

## Purpose
Vitest unit tests for the `useBlockingError` composable. They check how `report()`, `warn()` and `clear()` set state, and that each call to the composable gets its own state. They also check one behavioural difference from `notifyErrorMessages`: `warn()` must not send anything to Faro.

## Key elements
- **`captureExceptionMock`**: a `vi.fn()` that stands in for the observability store's `captureException`. It is installed with `vi.mock`, so `useObservabilityStore()` returns `{ captureException: captureExceptionMock }`.
- **`beforeEach`**: calls `vi.clearAllMocks()` so mock calls don't carry over between tests.
- **`report()` tests**:
  - `message` is set from the caught error's message.
  - `type` becomes `'error'`.
  - `captureException` is called with the original error object.
- **`warn()` tests**:
  - `message` is set from the given text.
  - `type` becomes `'warning'`.
  - `captureException` is never called, because an expected absence is not a failure.
- **`clear()` tests**:
  - `message` resets to `undefined` after a `report()`.
  - Calling `clear()` before anything has failed is safe.
- **Independent instances**: two `useBlockingError()` calls don't share state. Reporting on one leaves the other's `message` undefined.

## Relationships
- This file has no graph neighbors. It imports `useBlockingError` via the `@/infrastructure/utils/use-blocking-error.ts` alias and mocks the observability store module at `@/infrastructure/observability/store.ts`.
- The header comment contrasts it with a separate `errors.spec.ts`, which proves that `notifyErrorMessages` does report to Faro. This file proves the opposite for `warn`.

## Notes
- The observability store is stubbed because the real `captureException` does nothing until Faro connects. Without the stub, the "reports to Faro" and "never reports to Faro" assertions would pass whether or not the code was correct.
- The return values `message` and `type` are read through `.value`, so they are refs.
