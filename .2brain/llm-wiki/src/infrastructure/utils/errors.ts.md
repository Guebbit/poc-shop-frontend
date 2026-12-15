---
source: src/infrastructure/utils/errors.ts
source_sha256: 8dee6cd2878a632bbe1d207877f613b82ed8ccd5a6dd74b0a5a76a75932b0c02
context_sha256: 157b351dd5312718dd3e3cc86af49675cbb20e45d8c0b1e2f96fe78fdae6540d
generated_at: 2026-12-14T10:02:31.950089+00:00
model: claude-code:claude-sonnet-5-5
---

# src/infrastructure/utils/errors.ts

## Purpose
Shared error-handling helpers for the app. It binds the app's fallback wording to the toolkit's `extractErrorMessage`, classifies rejected API calls (no answer vs. answered, retryable, idempotency-related), and provides `notifyErrorMessages`, the toast + Faro pair used for ambient failures (list refreshes, background polls). Blocked workflows (save, delete, lookup) use `useBlockingError` instead, which reuses `getErrorMessage` but keeps the error local and renders it through `InlineErrorAlert`. See `docs/understand/request-flow.md` for choosing between them.

## Key elements
- `getErrorMessage(error, fallback?)`: returns the API's own sentence (`errors[0].message`, then `detail` from the RFC 9457 problem body), otherwise the toolkit's `extractErrorMessage`. The fallback defaults to `translate('api-errors.unknown')`. The problem `title` is deliberately never shown.
- `isAnswered(error)`: type guard for a rejection whose numeric `status` is non-zero. `onResponseReject` writes `status: 0` only when no response arrived.
- `isTransportFailure(error)`: `true` when nothing answered. These are the only failures reported to analytics, because the server already records any answered failure.
- `absentIs(error, ...statuses)`: `true` when the API answered with one of the given statuses, e.g. a 404 that means "nothing there".
- `isRetryableFailure(error)`: `true` for a transport failure or a 5xx.
- `keepsIdempotencyKey(error)`: `true` when the same `Idempotency-Key` should be resent. That means a transport failure or `409 IDEMPOTENCY_IN_FLIGHT`.
- `isGatewayFailure(error)`: a 5xx whose `instance` is not a string, meaning a gateway or proxy answered rather than the API.
- `isOutcomeUnknown(error)`: `409 IDEMPOTENCY_OUTCOME_UNKNOWN`.
- `hasErrorCode(error, ...codes)`: `true` if any `errors[].code` in the envelope matches.
- `rethrowUnlessAbsent(error, ...statuses)`: lets an "absent" answer through and rethrows anything else. It is documented as the rule three stores share.
- `notifyErrorMessages`: the toast + Faro helper for ambient failures. It is described in the module doc, but its code is past the visible part of the file.

## Relationships
- Imports `extractErrorMessage` from `@guebbit/js-toolkit`, `ERROR_CODES` from `@api/error-codes` (for the idempotency codes), and `translate` from `@/i18n`.
- Also imports `useObservabilityStore` from the observability store module.
- Consumes the reject envelope built by `onResponseReject` in the HTTP interceptors.
- Paired with `useBlockingError`, which calls `getErrorMessage`.
- The graph neighbors `use-admin-observability.ts`, `use-audit-trail.ts` and `use-consultations.ts` (under `src/modules/observability/composables/`) are related through the dependency graph. The visible content does not show which exports they use.

## Notes
- `isAnswered` is the single place `status` is proved to be a number. The other helpers read it without their own casts.
- `isRetryableFailure` and `keepsIdempotencyKey` differ on purpose. A 5xx is retryable, but its stored answer is replayed under the same key, so the key is not kept.
- `isGatewayFailure` relies on the absence of `instance`. A real app 500 whose request id was never minted is misread as a gateway failure. The documented cost is one extra replay.
- The empty-string result from the toolkit's extractor is intentional. The wording for an unreadable rejection is decided here, not in the toolkit.
