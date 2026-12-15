---
source: tests/unit/infrastructure/utils/use-blocking-error.spec.ts
source_sha256: cd49740ba0c1d98fbc9af90a5176440578c7bd55415fe168081631c57c2aa23c
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T14:52:41.149942+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/infrastructure/utils/use-blocking-error.spec.ts

## Purpose
Vitest unit tests for the `useBlockingError` composable (`src/infrastructure/utils/use-blocking-error.ts`). They cover its `report()`, `warn()` and `clear()` methods and the isolation of state between instances. A key goal is proving that `warn()` does not send anything to Faro, mirroring how the sibling `errors.spec.ts` proves that `notifyErrorMessages` does.

## Key elements
- **`captureExceptionMock`**: a `vi.fn()` standing in for the observability store's `captureException`.
- **`vi.mock('@/infrastructure/observability/store.ts', ...)`**: replaces `useObservabilityStore` with a stub that returns only `captureException`. The real one is a no-op until Faro connects, so assertions against it would pass vacuously.
- **`beforeEach`**: calls `vi.clearAllMocks()` so call counts don't leak between tests.
- **`report()` tests**: the message comes from the caught error, `type` becomes `'error'`, and `captureException` is called with the error.
- **`warn()` tests**: the message is the given text, `type` becomes `'warning'`, and `captureException` is never called.
- **`clear()` tests**: `message` resets to `undefined` after a `report()`, and calling `clear()` before any failure is safe.
- **Independent instances test**: calling `report()` on one `useBlockingError()` result leaves a second instance's `message` as `undefined`.

## Relationships
This file has no dependency-graph neighbors. It only imports `useBlockingError` (the unit under test) and mocks the observability store module so Faro reporting can be observed.

## Notes
- Returned `message` and `type` are accessed through `.value`, so they are refs.
- Faro reporting is the intended difference between the two paths: `report()` is for failures, while `warn()` is for expected absences such as "No order matches this reference."
