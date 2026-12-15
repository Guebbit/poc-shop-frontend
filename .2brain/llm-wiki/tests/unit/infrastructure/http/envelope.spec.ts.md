---
source: tests/unit/infrastructure/http/envelope.spec.ts
source_sha256: 692df94b6924572c49bee30ad9d4a3eed42be423d7d00f1d441461d962618cbb
context_sha256: 60e89e60e846750cf5595663650392ffbc337b0f4ee259b49ab2b358d76dfdf3
generated_at: 2026-12-14T14:44:50.638701+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/infrastructure/http/envelope.spec.ts

## Purpose
Vitest unit tests for the problem-details readers in `src/infrastructure/http/envelope.ts`, which pull structured error data out of the `{ errors }` list on rejected HTTP responses. Each case is written to mirror a real response shape (for example, what `onResponseReject` builds), not an invented input.

## Key elements
- **`getFirstApiError` suite**: checks that the first error is read from a reject envelope. It also checks that:
  - a body delivered as a JSON string is parsed (the orders CSV export uses `responseType: 'text'`);
  - `details` passes through untouched;
  - it returns `undefined` for an empty `errors` array, a missing or non-array `errors`, non-object entries, invalid JSON strings, and `undefined`, `null` or plain-string rejections.
- **`tooSoon(code, retryAfter)`**: local helper that builds a 429 problem through `aProblem`, with `details.retryAfter` set.
- **`getRetryAfter` suite**: returns the server's seconds only when the error code matches the requested one and the value is a number. It returns `undefined` for a different code, a string value `'42'`, or a plain `Error`.
- **`getRateLimitPolicy` suite**: reads `details.policy` (e.g. `'mfa-challenge'`), so a spent rate-limit budget can be told apart from an account lock. It returns `undefined` when no policy is present or the input is a plain `Error`.
- **`getRateLimitWait` suite**: returns the wait for a `RATE_LIMITED` refusal and `undefined` for any other code such as `CONFLICT`.

## Relationships
- Imports `aProblem` from `tests/support/unit/fixtures.ts` to build problem-shaped 429 responses (status plus an errors array) for the retry and rate-limit cases.

## Notes
- The empty `errors` array is deliberately covered: the contract puts no length guarantee on it, so downstream readers must never index into it blindly.
- `getFirstApiError` takes `unknown`-style input (strings, `null`, `undefined`), so it must not throw on non-object rejections.
