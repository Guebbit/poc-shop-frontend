---
source: tests/unit/infrastructure/http/http-request.spec.ts
<<<<<<< HEAD
generated_at: 2026-12-14T14:45:36.046603+00:00
=======
source_sha256: 0ff8405c57b5ee86524cf9dd5cb99dd59bcc3d83719078e06729b855a894071b
context_sha256: e79411de353296116c9afed31130912461620dd08d0e26309b4759960b6e6af0
generated_at: 2026-12-19T06:37:53.482069+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# tests/unit/infrastructure/http/http-request.spec.ts

## Purpose
<<<<<<< HEAD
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
=======
Unit tests for the request interceptors (`onRequest`, `onRequestReject`) in `src/infrastructure/http/interceptors.ts`. They check that every outgoing request gets the session credential's bearer token, the active language, and (when applicable) the `Analytics-Consent` header. The file's header explains why this matters: a missing token makes the API treat the user as signed out, and a missing language serves the fallback locale.

## Key elements
- **Mocks** (set up before the dynamic import of the interceptors):
  - `@/infrastructure/session` is mocked with `useSessionStore` (exposes `viewer`) and `sessionCredential` (returns the registered credential).
  - `pinia`'s `storeToRefs` is overridden to return the `hasSession` ref.
  - `src/infrastructure/analytics-consent.ts` is mocked with `useAnalyticsConsentStore().choice` and `isAnalyticsConsentEnabled`.
  - `@/i18n` is mocked with `getCurrentLocale` returning `'it'`, plus `translate` and `i18n`.
- **`signIn(token)`** registers a fake `SessionCredential` and sets `hasSession`. Its `authorize` adds `Authorization: Bearer <token>`, or nothing for an empty token (cookie mode). It also supplies `noteActivity`, a `vi.fn()`.
- **`makeConfig(headers)`** builds a stub `InternalAxiosRequestConfig` with `asStub`.
- **`describe('onRequest')`** covers:
  - Activity counting: a signed-in request counts, and one with `Session-Passive: true` does not.
  - Bearer token attached when authenticated, and no `Authorization` header when anonymous or when the credential has no token.
  - `Accept-Language` is always sent, including when anonymous.
  - The same config object is returned.
  - The `_askedBy` stamp is set to the current viewer id, kept on a replay, and absent for a guest.
  - The `Analytics-Consent` matrix:
    - `'true'` for an anonymous user who granted consent while the feature flag is on.
    - `'false'` when the user denied, whether guest or signed in, in either credential mode.
    - Omitted when the flag is off or consent is unknown.
    - Never `'true'` for a signed-in caller, even with a stale granted choice.
- **`describe('onRequest in cookie mode')`** checks that no `Authorization` header is sent and that no consent "yes" is added.
- **`describe('onRequestReject')`** checks that the error is rejected unchanged.

## Relationships
- Uses `asStub` from `tests/support/stub.ts` to build partial config and error objects.
- `src/infrastructure/utils/logger.ts` is a graph neighbor, but this file doesn't reference it.
- `tests/unit/app/forget-viewer-queries.spec.ts` is a neighbor, but this file doesn't reference it. The `_askedBy` stamp tested here is the kind of per-viewer marker such a spec could relate to.
- Session-refresh exclusions aren't tested here. The header says a separate session-refresh spec covers them against MSW.

## Notes
- The interceptors are loaded with a top-level `await import(...)` after the `vi.mock` calls, so the mocks are in place first.
- The `@/i18n` mock must include `translate`. `onResponseReject` calls it to build the 401 message, and a mock without it would throw before the refresh logic is reached.
- `beforeEach` resets all mutable state (`hasSession`, the registered credential, the viewer, consent choice and flag) and calls `vi.clearAllMocks()`.
- The `Bearer ` prefix is required because the backend splits the header on a space and takes index 1.
- The `Authorization` header must be absent, not `Bearer undefined`.
>>>>>>> core
