---
source: tests/unit/infrastructure/utils/errors.spec.ts
<<<<<<< HEAD
generated_at: 2026-12-14T14:50:12.082015+00:00
=======
source_sha256: 121aef2f14260bf29c44c1fafa5f67ad5f4de147e7b3462a1ac0066e87c7011b
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-19T06:40:32.335236+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# tests/unit/infrastructure/utils/errors.spec.ts

## Purpose
<<<<<<< HEAD
Vitest unit tests for the error helpers in `src/infrastructure/utils/errors.ts` (imported as `@/infrastructure/utils/errors.ts`). They cover how errors are turned into user-facing messages and reported to telemetry. They also cover the classifiers that decide whether a failure is a transport failure, a gateway failure, an unknown outcome, a missing resource or a failed precondition.

## Key elements
- **Setup:**
  - `beforeAll(() => loadLocale('en'))` loads the English dictionary. The "unknown error" fallback is translated copy, so assertions compare against `enMessages['api-errors'].unknown`.
  - The observability store module (`src/infrastructure/observability/store.ts`) is mocked so `useObservabilityStore().captureException` is a `vi.fn()` (`captureExceptionMock`). The real one is a no-op until Faro connects, so reporting assertions would otherwise pass vacuously.
  - A fresh Pinia is created in `beforeEach` for `notifyErrorMessages`.
- **`notifyErrorMessages`:**
  - Shows string, `Error` and `{ message }` values as-is.
  - Falls back to the generic message for non-recognised values (`42`), empty strings, `Error('')`, `{ message: '' }` and non-string `message` values.
  - Falls back for `null` without throwing.
  - Always reports the original value (not the derived message) to `captureException`, including on the fallback path.
- **`isTransportFailure`:** true when there is no envelope or no numeric `status`, and for `status: 0`. False for answered statuses such as 400, 401, 404, 422, 500 and 503.
- **`isOutcomeUnknown`:** true only for a 409 carrying the code `IDEMPOTENCY_OUTCOME_UNKNOWN`. False for other 409 codes, a 500, a 409 with no errors, `status: 0` and `undefined`.
- **`hasErrorCode`:** matches any of several codes in an `errors` list. False when `errors` is missing or not a list, when an entry has no `code`, for a lost connection and for `undefined`.
- **`isGatewayFailure`:** true for 502, 504 and 503 responses without an occurrence id (`instance`). False for a 500 carrying a `urn:uuid:` instance, for a 4xx, for `status: 0` and for `undefined`.
- **`absentIs`:** true if `status` matches any named status. False for unnamed statuses, for transport failures and when no statuses are given.
- **`rethrowUnlessAbsent`:** returns quietly for a named absence status. Otherwise it rethrows the original value unchanged, including transport failures.
- **`isPreconditionFailed`:** the excerpt shows `true` for `{ status: 412 }`. Its negative cases (starting with 409 and 422) are cut off.

## Relationships
- This file has no dependency-graph neighbors; it is a standalone spec.
- It imports the helpers under test from `@/infrastructure/utils/errors.ts`, including `isRetryableFailure`, which appears in the imports.
- It uses `loadLocale` from `@/i18n` and the `en.json` locale file for the translated fallback text.
- Comments refer to `http/interceptors.ts` (`onResponseReject`) as the producer of `status: 0`, and to the account export and shipping stores as callers of the absence helpers.

## Notes
- Several comments say each guard (`&& error`, `&& error.message`) gets its own falsy-shape case, because they are easy to drop in review.
- `isTransportFailure` exists so that anything the server already answered is not reported again from the browser. Both repos write to the same Umami website, so a repeat would store one refusal as two indistinguishable rows.
- A dropped connection must never count as "absent". Otherwise an outage would render as an empty state instead of an error.
=======
Vitest unit tests for the error helpers in `src/infrastructure/utils/errors.ts`. They cover how errors become user-facing messages, and how API and transport errors are classified so callers can decide whether to retry, reload, treat the result as absence, or report it to analytics.

## Key elements
- **Setup**: `beforeAll` loads the `en` locale with `loadLocale`. The fallback text is translated copy, so without the dictionary the tests would compare against a raw key. Expected fallback text is read from `enMessages['api-errors'].unknown`.
- **Observability mock**: `vi.mock` replaces `useObservabilityStore` with a stub that exposes `captureExceptionMock`. The real `captureException` is a no-op until Faro connects, so assertions about reporting would otherwise pass vacuously. A fresh Pinia is set up before each `notifyErrorMessages` test.
- **`notifyErrorMessages`**:
  - Shows string messages, `Error.message`, and `{ message }` objects.
  - Falls back to the generic message for non-recognized values: numbers, `null` (without throwing), empty strings, empty `Error` messages, empty `message` properties, and non-string `message` values.
  - Always reports the original value to observability (`captureException`), including when the message could not be derived.
- **`isTransportFailure`**: True when there is no usable numeric status. This covers `undefined`, `null`, strings, numbers, envelopes with no status, and string or null statuses. A numeric `status: 0` also counts as a transport failure. Answered statuses such as 400, 401, 404, 422, 500 and 503 are not.
- **`isOutcomeUnknown`**: True only for a 409 carrying the `IDEMPOTENCY_OUTCOME_UNKNOWN` error code. It is false for other 409 codes, a 500, a 409 with no errors, status 0, and `undefined`.
- **`hasErrorCode`**: Matches any of the given codes in the `errors` list. It is false for missing or non-array `errors`, entries with no `code`, status 0, and `undefined`.
- **`isGatewayFailure`**: True for 502, 504 and 503 answers that have no `instance` occurrence id, meaning the API did not write them. It is false for a 500 carrying an `instance` URN, a 4xx, status 0, and `undefined`.
- **`absentIs`**: True when the error's status is one of the named statuses. It is always false for transport failures and when no statuses are named.
- **`rethrowUnlessAbsent`**: Returns quietly for named absence statuses. Otherwise it rethrows the original value unchanged, including transport failures.
- **`isPreconditionFailed`**: Tested for a 412 answer, with 409 and 422 as negative cases.
- **Imported but not shown**: `isRetryableFailure` is imported, but the visible part of the file contains no tests for it.

## Relationships
This file has no dependency-graph neighbors. It imports the module under test, an observability store that it mocks, and the i18n loader and English locale dictionary, but none of these are tracked as graph neighbors. Comments also mention an HTTP interceptor (`onResponseReject`) that writes `status: 0`, and the stores that call `rethrowUnlessAbsent`. Neither is imported.

## Notes
- The classifiers encode the rule that anything the server answered is already recorded in the shared Umami website. Only "no answer at all" is reported from the browser, so an answered error is not recorded twice.
- A transport failure must never read as "absence", so an outage cannot render as an empty state. `absentIs` and `rethrowUnlessAbsent` are tested specifically for this.
- Each falsy-message shape has its own test case so that dropping any single guard (`&& error`, `&& error.message`) fails a test.
- The empty `new Error('')` case carries an `eslint-disable` for `unicorn/error-message`, because the empty message is the input under test.
>>>>>>> core
