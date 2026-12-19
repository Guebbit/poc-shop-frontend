---
source: tests/unit/infrastructure/utils/use-missing-record.spec.ts
generated_at: 2026-12-19T12:24:46.242344+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/infrastructure/utils/use-missing-record.spec.ts

## Purpose
Unit tests for the `useMissingRecord` composable in `src/infrastructure/utils/use-missing-record.ts`. They check one decision: when a record page fails to load, a 404 or 403 sends the visitor to the Error page, and any other failure shows a toast and leaves the visitor on the page. The router and toast store are stubbed, so nothing else is exercised.

## Key elements
- **Mocks (via `vi.mock`)**
  - `vue-router`: `useRouter` returns `{ replace: replaceMock, currentRoute: { value: { params: { locale: 'it' } } } }`.
  - `@guebbit/vue-toolkit`: `useNotificationsStore` returns `{ addMessage: addMessageMock }`.
  - `src/infrastructure/observability/store.ts` (imported via its `@/` alias): `useObservabilityStore` returns `{ captureException: captureExceptionMock }`.
  - `@/i18n`: `translate` returns the key it receives, so assertions compare against raw i18n keys.
- **`replaceMock`, `addMessageMock`, `captureExceptionMock`**: `vi.fn()` spies. `vi.clearAllMocks()` resets them in `beforeEach`.
- **Test cases** (the handler is created with `useMissingRecord()` and then called with an error):
  - `{ status: 404 }` calls `replace` with `{ name: 'Error', params: { locale: 'it', status: 404, message: 'error-page.not-found' } }`. No toast is shown.
  - `{ status: 403 }` calls `replace` with the same shape, using `status: 403` and `message: 'navigation.error-forbidden'`.
  - `{ status: 500, errors: [{ message: 'boom' }] }` does not call `replace`. It calls `addMessage('boom')` and `captureException(error)` with the original error.
  - `new Error('offline')`, which has no status, does not call `replace`, and `addMessage` is called.

## Relationships
- Tests `useMissingRecord` from `src/infrastructure/utils/use-missing-record.ts`, which is imported via the `@/` alias.
- Mocks `vue-router`, `@guebbit/vue-toolkit`, the observability store and `@/i18n`.
- No graph neighbors are listed.

## Notes
- The locale `'it'` comes from the mocked `currentRoute.value.params.locale`. The first test's name says the redirect uses the visitor's locale and replaces the dead history entry. It checks the `replace` call and the locale param.
- The 5xx test checks both the toast and the `captureException` call. The offline test only checks that a toast was shown. It does not check the message text or whether `captureException` was called.
