---
source: tests/unit/infrastructure/utils/use-ambient-error.spec.ts
generated_at: 2026-12-14T14:52:31.750033+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/infrastructure/utils/use-ambient-error.spec.ts

## Purpose
Vitest unit tests for `useAmbientError`, the handler used when a fire-and-forget read fails and there is no view to display an error. The tests check that the failure is shown as a toast and that the original error is still sent to the observability store.

## Key elements
- `addMessageMock`: stub for the toast dispatcher (`addMessage`).
- `captureExceptionMock`: stub for the observability store's `captureException`.
- `vi.mock('@guebbit/vue-toolkit', ...)`: replaces `useNotificationsStore` with an object exposing `addMessage`.
- `vi.mock('@/infrastructure/observability/store.ts', ...)`: replaces `useObservabilityStore` with an object exposing `captureException`.
- `vi.mock('@/i18n', ...)`: replaces `translate` with an identity function that returns the key.
- `beforeEach`: calls `vi.clearAllMocks()` so call counts don't carry over between tests.
- Test "toasts the API message and reports the original error": passes `{ status: 500, errors: [{ message: 'boom' }] }`. It expects `addMessage` to be called with `'boom'` and `captureException` to be called with the same error object.
- Test "toasts a failure that never got an answer": passes `new Error('offline')`. It expects `addMessage` to be called exactly once.

## Relationships
- This file has no dependency-graph neighbors.
- It imports `useAmbientError` from the module aliased as `@/infrastructure/utils/use-ambient-error.ts`, the unit under test. It is called as `useAmbientError()(error)`, so the hook returns a handler function.
- It mocks the notifications store from `@guebbit/vue-toolkit`, the observability store module aliased as `@/infrastructure/observability/store.ts`, and `translate` from `@/i18n`. The implementation is expected to use these dependencies.

## Notes
- The second test only checks that a toast is shown once. It does not assert the toast text or whether `captureException` is called for errors without an API response.
- The `translate` mock returns the key unchanged, so any translated fallback message would appear as its i18n key. The tests don't assert on that.
