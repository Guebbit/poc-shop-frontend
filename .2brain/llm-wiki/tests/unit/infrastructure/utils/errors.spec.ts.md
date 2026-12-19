---
source: tests/unit/infrastructure/utils/errors.spec.ts
generated_at: 2026-12-19T12:22:45.846245+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/infrastructure/utils/errors.spec.ts

## Purpose
Vitest unit tests for the error helpers in `src/infrastructure/utils/errors.ts`. They cover how errors are turned into user-facing messages and reported to observability. They also cover how API and transport failures are classified, and how "absence" statuses such as a 404 are told apart from real failures.

## Key elements
- **Test setup**
  - `beforeAll(() => loadLocale('en'))` loads the English dictionary. The "unknown" fallback is translated copy, and without the dictionary assertions would compare against a raw key.
  - `captureExceptionMock` stubs `useObservabilityStore` through `vi.mock` on the observability store module (`src/infrastructure/observability/store.ts`). The real `captureException` is a no-op until Faro connects, so reporting assertions would pass vacuously against it.
- **`notifyErrorMessages`**
  - Passes strings, `Error` messages and `{ message }` objects to the `addMessage` callback.
  - Falls back to `enMessages['api-errors'].unknown` for `42`, `''`, `new Error('')`, `{ message: '' }`, a non-string `message` and `null`. The `null` case must not throw.
  - Reports the original value, not the derived message, to `captureException`. It also reports when no message could be derived.
- **`isTransportFailure`**
  - True for `undefined`, `null`, strings, numbers, envelopes with no numeric status, and a numeric `status: 0`.
  - False for answered statuses 400, 401, 404, 422, 500 and 503.
  - The stated reason: the server's answers are already recorded in Umami, so only "no answer at all" is reported from the browser.
- **`isOutcomeUnknown`**: true only for a 409 carrying the `IDEMPOTENCY_OUTCOME_UNKNOWN` code. It is false for other 409 codes, a 500, a 409 with no errors, `status: 0` and `undefined`.
- **`hasErrorCode`**: true when any entry in `errors` matches any of the given codes. It is false for a missing or non-array `errors`, entries with no `code`, a lost connection and `undefined`.
- **`isGatewayFailure`**: true for 502, 504 and 503 responses that lack the API's own `instance` occurrence id. It is false for a 500 carrying an `instance` urn, a 4xx, `status: 0` and `undefined`.
- **`absentIs`**
  - Returns true when the status matches any status the caller named.
  - Returns false for unnamed statuses, for transport failures however the statuses are named, and when no status is named.
- **`rethrowUnlessAbsent`**: returns quietly for named absence statuses. Otherwise it rethrows the original value unchanged, including transport failures.
- **`isPreconditionFailed`**: tested for a 412 answer, which an edit form handles with "reload", not a resend. It must be false for other statuses such as 409 and 422. The rest of that suite, and anything after it, is not shown here.

## Relationships
- Imports the helpers under test from `src/infrastructure/utils/errors.ts`.
- Uses `loadLocale` from `@/i18n` and the English locale file (`en.json`) to resolve the expected fallback text.
- Uses `createPinia` and `setActivePinia` from Pinia, so the notify tests have an active store.
- Mocks the observability store module.
- A comment references `onResponseReject` in the HTTP interceptors, which writes `status: 0` for offline, timeout, CORS and cancel cases.
- The dependency graph lists no neighbors.

## Notes
- The tests for falsy and non-string message shapes are separate cases on purpose. Each one protects a guard (`&& error`, `&& error.message`) that is easy to drop in review.
- A numeric `status: 0` counts as a transport failure, not an answer. This is deliberate, because every rejection the app produces already carries a number.
- `absentIs` and `rethrowUnlessAbsent` must never read a dropped connection as "nothing there". Otherwise an outage would render as an empty state instead of an error.
- `vi.clearAllMocks()` and a fresh Pinia run in `beforeEach`, but only inside the `notifyErrorMessages` describe block.
