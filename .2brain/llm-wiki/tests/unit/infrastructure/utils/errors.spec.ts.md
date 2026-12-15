---
source: tests/unit/infrastructure/utils/errors.spec.ts
generated_at: 2026-12-14T14:50:12.082015+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/infrastructure/utils/errors.spec.ts

## Purpose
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
