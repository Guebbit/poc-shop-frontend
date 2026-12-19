---
source: tests/unit/infrastructure/http/envelope.spec.ts
source_sha256: 692df94b6924572c49bee30ad9d4a3eed42be423d7d00f1d441461d962618cbb
context_sha256: 60e89e60e846750cf5595663650392ffbc337b0f4ee259b49ab2b358d76dfdf3
generated_at: 2026-12-19T12:19:18.914824+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/infrastructure/http/envelope.spec.ts

## Purpose
Vitest unit tests for the problem-details readers in `src/infrastructure/http/envelope.ts`, which pull structured error data out of rejected HTTP responses (the `{ errors: [...] }` list). Each case is named after a real response shape it stands for (a reject envelope, a JSON-string body, a 429 cooldown) rather than an invented input.

## Key elements
- **`getFirstApiError` tests**
  - Reads the first error from a reject envelope, e.g. `{ code: 'REAUTH_REQUIRED' }`.
  - Parses a body that arrived as a JSON string (as from a `responseType: 'text'` request such as the orders CSV export). Non-JSON text gives `undefined`.
  - Passes `details` through untouched.
  - Returns `undefined` for an empty `errors` array, a missing or non-array `errors`, a non-object entry, and non-object rejections (`undefined`, `null`, a plain string).
- **`tooSoon(code, retryAfter)`** is a local helper. It builds a 429 problem with `aProblem(429, [{ code, message: 'Too soon', details: { retryAfter } }])`.
- **`getRetryAfter` tests**
  - Returns the seconds when the error code matches the requested one.
  - Returns `undefined` for a different code, for a non-numeric `retryAfter` (`'42'`), and for a plain `Error`.
- **`getRateLimitPolicy` tests**
  - Returns `details.policy` (e.g. `'mfa-challenge'`), which tells a spent budget apart from the account lock.
  - Returns `undefined` when there is no policy or the input is a plain `Error`.
- **`getRateLimitWait` tests**
  - Returns the wait for `RATE_LIMITED` refusals only. A `CONFLICT` refusal gives `undefined`.

## Relationships
- Imports `aProblem` from `tests/support/unit/fixtures.ts` to build 429 problem responses.

## Notes
- An empty `errors` array is legal at the type level, so the tests require readers to return `undefined` rather than index into it blindly.
- `getRetryAfter` is strict: it accepts only a numeric `retryAfter` on the named error code.
