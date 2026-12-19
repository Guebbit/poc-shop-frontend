---
source: tests/unit/infrastructure/http/envelope.spec.ts
<<<<<<< HEAD
source_sha256: 692df94b6924572c49bee30ad9d4a3eed42be423d7d00f1d441461d962618cbb
context_sha256: 60e89e60e846750cf5595663650392ffbc337b0f4ee259b49ab2b358d76dfdf3
generated_at: 2026-12-14T14:44:50.638701+00:00
=======
generated_at: 2026-12-19T06:37:22.513696+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# tests/unit/infrastructure/http/envelope.spec.ts

## Purpose
<<<<<<< HEAD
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
=======
Vitest unit tests for the problem-details readers exported by the HTTP envelope module (imported as `@/infrastructure/http/envelope.ts`). These readers pull structured data out of the `{ errors: [...] }` envelope on rejected HTTP responses. Each case is tied to a real response shape (a reject envelope, a text-mode JSON body, a 429 cooldown) rather than an arbitrary input.

## Key elements
- **`getFirstApiError` tests**
  - Returns the first entry of `errors` from a reject envelope, e.g. `{ code: 'REAUTH_REQUIRED' }`.
  - Parses a body delivered as a JSON string, as with a `responseType: 'text'` request such as the orders CSV export. Non-JSON strings give `undefined`.
  - Passes `details` through untouched, e.g. `details.retryAfter`.
  - Returns `undefined` for an empty `errors` array, a missing or non-array `errors`, a non-object entry, and a non-object rejection (`undefined`, `null`, a plain string).
- **`tooSoon(code, retryAfter)`**: local helper that builds a 429 problem through `aProblem`, with `details.retryAfter`.
- **`getRetryAfter` tests**
  - Returns the number of seconds for the named code, e.g. `'RATE_LIMITED'`.
  - Returns `undefined` when the code differs, when `retryAfter` is not a number (the string `'42'`), or when given a plain `Error`.
- **`getRateLimitPolicy` tests**
  - Returns `details.policy` (e.g. `'mfa-challenge'`). The comment says this tells a spent budget apart from the account lock.
  - Returns `undefined` when there is no policy or the input is an `Error`.
- **`getRateLimitWait` tests**
  - Returns the wait for a `RATE_LIMITED` refusal and `undefined` for any other code.

## Relationships
- Imports `aProblem` from `tests/support/unit/fixtures.ts` to build 429 problem objects with a status and an errors list.

## Notes
- An empty `errors` array is legal at the type level, so the readers must never index into it blindly. One test pins this.
- `getRetryAfter` is strict: it needs both a matching code and a numeric `retryAfter`.
- Comments mention `onResponseReject` as the builder of the reject envelope and a `step-up.ts` consumer that reads `REAUTH_REQUIRED` from it.
>>>>>>> core
