---
source: src/infrastructure/http/envelope.ts
source_sha256: dc0de660f1cc74f2e5291fe9b76ebdb71d6b05cd7304427822e7c2834f1cb1c0
context_sha256: 95d32c342917f370e643cacbbbda106ac3e2ee43fd331c36b5bff5d25635bfd3
generated_at: 2026-12-14T09:57:27.466924+00:00
model: claude-code:claude-sonnet-5-5
---

# src/infrastructure/http/envelope.ts

## Purpose
Type-guard based readers for the `errors` list in an RFC 9457 problem document. Every refusal arrives in this shape, so it lives in the HTTP transport layer rather than in a store. Each reader narrows `unknown` to a plain object and checks keys before using them, so nothing trusts the declared types past the wire. A success has nothing to unwrap: its body is the payload itself.

## Key elements
- `ApiErrorItem`: interface for one structured error. `code` and `details` are both `unknown`, so the caller must check them.
- `isObjectRecord(value)`: type guard that is true for any non-null object. Exported.
- `parsedBody(value)` (module-private): parses a string body as JSON via `parseJsonSafe`. Any other value passes through unchanged. This covers requests made with `responseType: 'text'`, which deliver even the error envelope as a string.
- `getFirstApiError(value)`: returns `errors[0]` from a rejection or raw error body, or `undefined` if the shape doesn't match. It does not assume the array has a first entry, since an empty `errors` array is legal.
- `getRetryAfter(value, code)`: returns `details.retryAfter` (a number) only when the first error's `code` equals the given `ErrorCode`. Otherwise it returns `undefined`.
- `getRateLimitPolicy(value)`: returns `details.policy` (a string), the name of the limiter that answered. For example, `mfa-challenge` marks a spent per-challenge budget. The per-account lock carries no policy.
- `getRateLimitWait(value)`: `getRetryAfter` fixed to `ERROR_CODES.RATE_LIMITED`. It covers both a spent budget and the 2FA wrong-code lock.

## Relationships
- The neighbors `antibot.ts` and `step-up.ts` sit in the same HTTP layer. The file's own comments say a step-up challenge on a text-typed response would go unread without the string parsing in `parsedBody`, so `step-up.ts` is a likely consumer of these readers. The file's content doesn't show how `antibot.ts` uses it.
- The file's imports (`@api/error-codes` and `parseJsonSafe`) are not among these neighbors.

## Notes
- All readers return `undefined` on any mismatch and never throw.
- `parsedBody` returns `undefined` for a string that isn't valid JSON, so such a body reads as "no error".
- `retryAfter` is the server's own seconds-to-wait. The intent is for UI countdowns to match what the server will enforce.
- The readers accept either the envelope `onResponseReject` builds or an axios error's own `response.data`.
