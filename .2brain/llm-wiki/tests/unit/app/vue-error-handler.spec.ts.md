---
source: tests/unit/app/vue-error-handler.spec.ts
generated_at: 2026-12-19T12:16:45.116031+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/app/vue-error-handler.spec.ts

## Purpose
Unit tests for `handleUncaughtVueError`, the implementation behind `app.config.errorHandler`. The tests pin down three guarantees. An uncaught component error reaches Faro (via the observability store). The visitor sees a generic toast. The handler never throws a second error that would replace the one it is reporting.

## Key elements
- `captureException` / `addMessage`: `vi.fn()` stubs for the observability store's `captureException` and the notifications store's `addMessage`.
- Module mocks:
  - `src/infrastructure/observability/store.ts` (imported as `@/infrastructure/observability/store.ts`) provides `useObservabilityStore`, which returns `{ captureException }`.
  - `@guebbit/vue-toolkit` provides `useNotificationsStore`, which returns `{ addMessage }`.
  - `@/i18n` provides `translate`, an identity function, so assertions see the dictionary key instead of a translation.
- `beforeEach(() => vi.clearAllMocks())`: resets call history between tests.
- Test cases:
  - An `Error` is passed to `captureException` as the same instance.
  - A non-Error throw (a string) is wrapped, so `captureException` receives an `Error` instance.
  - The toast uses `GENERIC_ERROR_KEY` and never the raw thrown value.
  - The handler does not throw when `captureException` throws (simulated with `'pinia not active'`), which covers stores that aren't ready yet.

## Relationships
- Tests `handleUncaughtVueError` from `@/app/vue-error-handler`.
- Imports `GENERIC_ERROR_KEY` from `@/app/utils/error-messages` and uses it as the expected toast argument.
- Mocks the observability store, `@guebbit/vue-toolkit` and `@/i18n` so no real stores or translations are needed.

## Notes
- The handler is called as `(error, null, info)`. The tests pass `null` as the second argument and the info strings `'render function'` and `'setup'`.
- The "stores not ready" test only makes `captureException` throw. It doesn't make `addMessage` throw, and it doesn't assert whether the toast is still shown.
