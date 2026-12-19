---
source: tests/unit/infrastructure/utils/use-missing-record.spec.ts
<<<<<<< HEAD
source_sha256: fc2eaabccc8938a93f4762440bf01c6e496ffaf0fa7dcf690c3fdd2195db9ee5
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T14:53:03.479088+00:00
=======
generated_at: 2026-12-19T06:42:06.544467+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# tests/unit/infrastructure/utils/use-missing-record.spec.ts

## Purpose
<<<<<<< HEAD
Vitest unit spec for `useMissingRecord` (from `src/infrastructure/utils/use-missing-record.ts`). It verifies the one decision the helper makes when a record page fails to load: a "not there" (404) or "not yours" (403) answer redirects to the Error page, while any other failure shows a toast and keeps the user on the page. The router, toast store, observability store and i18n are all stubbed, so only the status-to-outcome choice is tested.

## Key elements
- `replaceMock`: stub for the router's `replace`, resolving a promise.
- `addMessageMock`: stub for the notifications store's `addMessage`.
- `captureExceptionMock`: stub for the observability store's `captureException`.
- `vi.mock(...)` calls:
  - `vue-router`: `useRouter` returns `replace` and a `currentRoute` with `params.locale = 'it'`.
  - `@guebbit/vue-toolkit`: `useNotificationsStore` returns `{ addMessage }`.
  - `src/infrastructure/observability/store.ts`: `useObservabilityStore` returns `{ captureException }`.
  - `@/i18n`: `translate` returns the key unchanged.
- `beforeEach`: calls `vi.clearAllMocks()` to reset stubs between tests.
- Test cases in `describe('useMissingRecord')`:
  - **404:** calls `replace` with `{ name: 'Error', params: { locale: 'it', status: 404, message: 'error-page.not-found' } }`, with no toast.
  - **403:** calls `replace` to `Error` with `status: 403` and message `navigation.error-forbidden`.
  - **Other status (e.g. 500 with `errors: [{ message: 'boom' }]`):** no redirect; toasts `'boom'` and reports the error object via `captureException`.
  - **Error with no status (`new Error('offline')`):** no redirect; a toast is shown.

## Relationships
No graph neighbors. The spec imports `useMissingRecord` and mocks `vue-router`, `@guebbit/vue-toolkit`, the observability store and `@/i18n`.

## Notes
- Usage pattern is `useMissingRecord()(error)`: the composable returns a handler that takes the error.
- The redirect uses `replace` (not push), so the dead history entry is replaced. The locale comes from the current route params.
- Because `translate` is stubbed to return keys, the tests assert on i18n keys rather than translated text.
- The offline-error test only asserts that a toast is shown, not its text, and does not check `captureException`.
=======
Unit tests for the `useMissingRecord` composable from `src/infrastructure/utils/use-missing-record.ts`. The composable handles API failures on a record page. A 404 ("not there") or 403 ("not yours") sends the user to the Error page, and any other failure shows a toast and keeps the user on the page. The router, toast store, observability store and i18n are all stubbed, so the tests only check which of the two outcomes a given status triggers.

## Key elements
- **`replaceMock`**: stub for the router's `replace`. It returns a resolved promise.
- **`addMessageMock`**: stub for the notifications store's `addMessage`, which is the toast dispatcher.
- **`captureExceptionMock`**: stub for the observability store's `captureException`.
- **`vi.mock(...)` calls**: replace four modules.
  - `vue-router`: `useRouter` returns `replace` and a `currentRoute` with `params.locale = 'it'`.
  - `@guebbit/vue-toolkit`: `useNotificationsStore`.
  - `src/infrastructure/observability/store.ts` (imported as `@/infrastructure/observability/store.ts`): `useObservabilityStore`.
  - `@/i18n`: `translate` returns the key unchanged.
- **`beforeEach`**: calls `vi.clearAllMocks()`.
- **Test cases** (`describe('useMissingRecord')`), each calling `useMissingRecord()(error)`:
  - **404**: calls `replace` with `{ name: 'Error', params: { locale: 'it', status: 404, message: 'error-page.not-found' } }`. No toast is shown.
  - **403**: calls `replace` with status 403 and message `navigation.error-forbidden`.
  - **Other status (500 with `errors[0].message`)**: does not call `replace`. It toasts `'boom'` and calls `captureException` with the original error.
  - **Plain `Error('offline')`** (no status): does not call `replace`, and a toast is shown.

## Relationships
The only module under test is `src/infrastructure/utils/use-missing-record.ts`, imported for real as `@/infrastructure/utils/use-missing-record.ts`. Everything it depends on is mocked: `vue-router`, `@guebbit/vue-toolkit`, the observability store and `@/i18n`.

## Notes
- `useMissingRecord()` returns a handler function, so the tests call it as `useMissingRecord()(error)`.
- The locale on the Error route comes from the current route's `params.locale`. The test fixes it to `'it'`.
- `translate` is mocked as the identity function, so the assertions compare against i18n keys, not translated text.
- The "other failure" test expects `captureException` to be called with the error. The "never got an answer" test only checks that a toast was added, and does not check `captureException`.
>>>>>>> core
