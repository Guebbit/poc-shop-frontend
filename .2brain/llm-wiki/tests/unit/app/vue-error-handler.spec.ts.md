---
source: tests/unit/app/vue-error-handler.spec.ts
source_sha256: 17f1cbe872c1bebe851d9090f6f2db5bd3131c3007cf6a12d7589b42de464d3e
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T14:41:32.953142+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/app/vue-error-handler.spec.ts

## Purpose
Unit tests for `handleUncaughtVueError` (`@/app/vue-error-handler`), the implementation behind `app.config.errorHandler`. It verifies that an uncaught component render/setup/watcher error is reported to Faro, that the visitor is shown a generic error toast, and that the handler never throws a second error that would replace the original.

## Key elements
- `captureException` — `vi.fn()` stub for the observability store's `captureException`.
- `addMessage` — `vi.fn()` stub for the notifications store's toast dispatcher.
- Module mocks:
  - `src/infrastructure/observability/store.ts` provides `useObservabilityStore` returning `{ captureException }`.
  - `@guebbit/vue-toolkit` provides `useNotificationsStore` returning `{ addMessage }`.
  - `@/i18n` provides `translate` as an identity function, so assertions see the dictionary key rather than a translation.
- `beforeEach(() => vi.clearAllMocks())` resets the stubs between tests.
- Test cases in `describe('handleUncaughtVueError')`:
  - A thrown `Error` is passed to `captureException` as the same instance.
  - A non-Error throw (a string) is wrapped, so `captureException` receives an `Error` instance.
  - The toast is `addMessage(GENERIC_ERROR_KEY)`, never the raw thrown value.
  - If `captureException` throws (for example "pinia not active"), the handler does not throw.

## Relationships
- Tests `handleUncaughtVueError` from `@/app/vue-error-handler`.
- Imports `GENERIC_ERROR_KEY` from `@/app/utils/error-messages` and expects it as the toast message.
- Replaces the observability store, `@guebbit/vue-toolkit` notifications, and `@/i18n` with mocks, so no real stores or translations are involved.

## Notes
- The handler is called as `(error, null, info)`, matching Vue's `errorHandler` signature of error, instance, info string. The tests pass `null` for the instance.
- The "stores not ready" case only simulates `captureException` throwing once. It does not exercise a failure in `addMessage`.
