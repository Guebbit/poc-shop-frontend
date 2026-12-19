---
source: tests/unit/infrastructure/utils/use-ambient-error.spec.ts
generated_at: 2026-12-19T12:24:14.477924+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/infrastructure/utils/use-ambient-error.spec.ts

## Purpose
Unit tests for `useAmbientError` from `src/infrastructure/utils/use-ambient-error.ts`. The composable handles errors from fire-and-forget reads that have no view to display an error in: it shows a toast, and the original error is still reported to the observability store.

## Key elements
- `addMessageMock`: stub for the toast dispatcher (`addMessage`).
- `captureExceptionMock`: stub for the observability store's `captureException`.
- `vi.mock('@guebbit/vue-toolkit', ...)`: replaces `useNotificationsStore` with a store that exposes only `addMessage`.
- `vi.mock('@/infrastructure/observability/store.ts', ...)`: replaces `useObservabilityStore` (from `src/infrastructure/observability/store.ts`) with a store that exposes only `captureException`.
- `vi.mock('@/i18n', ...)`: replaces `translate` with an identity function that returns the key.
- `beforeEach`: calls `vi.clearAllMocks()` so call counts don't carry over between tests.
- Test "toasts the API message and reports the original error": passes `{ status: 500, errors: [{ message: 'boom' }] }`. It expects `addMessage` to be called with `'boom'` and `captureException` to be called with the same error object.
- Test "toasts a failure that never got an answer": passes `new Error('offline')`. It expects `addMessage` to be called exactly once.

## Relationships
This file has no graph neighbors. It imports `useAmbientError` and stubs the notifications, observability and i18n modules, so none of them run for real.

## Notes
- `useAmbientError()` returns a handler function, which the tests call immediately with the error.
- The first test shows that an API-shaped error with `errors[0].message` is toasted using that message. The second test only checks that a plain `Error` produces one toast. It doesn't check the message text or whether the error is reported.
- The `translate` mock is defined, but no test asserts on translated output.
