---
source: tests/unit/infrastructure/http/http-request.spec.ts
generated_at: 2026-12-14T14:45:36.046603+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/infrastructure/http/http-request.spec.ts

## Purpose
Unit tests for the request interceptors (`onRequest`, `onRequestReject`) in `src/infrastructure/http/interceptors.ts`. They check that each outgoing request gets the bearer token (via the session credential), the active language, and the guest `Analytics-Consent` header where it applies. Refresh-exclusion behavior is not tested here. It is covered by `src/modules/<name>/tests/session-refresh.spec.ts`.

## Key elements
- **Mocks** (installed before the dynamic import of the interceptors):
  - `@/infrastructure/session` is mocked with `useSessionStore` (exposes `viewer`) and `sessionCredential`.
  - `pinia`'s `storeToRefs` is mocked to return the `hasSession` ref.
  - `src/infrastructure/analytics-consent.ts` is mocked with a store `choice` and `isAnalyticsConsentEnabled`.
  - `@/i18n` is mocked with locale `'it'`, plus `translate` and `i18n.global.t`.
- **Mutable state**: `hasSession`, `registered` (the credential), `viewer`, `analyticsConsentChoice` and `analyticsGuestConsentEnabled`. `beforeEach` resets all of them and calls `vi.clearAllMocks()`.
- **`signIn(token)`**: registers a credential that holds a session. It writes `Authorization: Bearer <token>`, or nothing when the token is empty (cookie mode). It also exposes the `noteActivity` mock.
- **`makeConfig(headers)`**: builds a minimal `InternalAxiosRequestConfig` with `asStub`.
- **`describe('onRequest')`** covers:
  - activity counting: a request with the `Session-Passive` header is not counted;
  - the `Bearer` prefix and an absent `Authorization` header when anonymous or when the token is empty;
  - `Accept-Language`, which is always sent, including when anonymous;
  - returning the same config object;
  - the `_askedBy` stamp: set from the viewer on first send, kept on a replay, absent for a guest;
  - the `Analytics-Consent` matrix: `'true'` for a guest who granted, `'false'` for a denier (guest or signed in, either credential mode), omitted when consent is unknown or the flag is off, and never a "yes" for a signed-in caller.
- **`describe('onRequest in cookie mode')`**: no `Authorization` header, and no consent "yes".
- **`describe('onRequestReject')`**: rejects with the original error, untouched.

## Relationships
- `tests/support/stub.ts`: supplies `asStub`, used to build the partial axios config and error objects.
- `src/infrastructure/utils/logger.ts` and `tests/unit/app/forget-viewer-queries.spec.ts` are graph neighbors. This file shows no direct use of either.
- Imports the real interceptors from `src/infrastructure/http/interceptors.ts` and replaces its session, analytics-consent and i18n dependencies with mocks.

## Notes
- The interceptors are loaded with top-level `await import(...)` after the `vi.mock` calls. Moving the import above them would load the real modules.
- `translate` is mocked even though request tests don't use it. `onResponseReject` calls it to build the 401 message, so without it the module would throw.
- The `Bearer ` prefix matters because the backend's `getTokenBearer` splits on a space and takes index 1. An absent header is expected instead of `Bearer undefined`, which some servers answer with a 400.
- A stale guest "granted" choice must not override the account's stored preference once signed in. That is why signed-in callers never send a "yes".
