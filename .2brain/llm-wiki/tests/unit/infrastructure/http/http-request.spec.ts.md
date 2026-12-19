---
source: tests/unit/infrastructure/http/http-request.spec.ts
generated_at: 2026-12-19T12:19:48.889503+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/infrastructure/http/http-request.spec.ts

## Purpose
Unit tests for the request interceptors (`onRequest`, `onRequestReject`) in `src/infrastructure/http/interceptors.ts`. They check that every outgoing request gets the session credential's bearer token, the active language, and the guest `Analytics-Consent` header when it applies. Getting these wrong either logs the user out from the API's point of view or serves responses in the fallback locale. The refresh-exclusion logic is tested elsewhere, in `src/modules/<name>/tests/session-refresh.spec.ts`, against MSW.

## Key elements
- **Module mocks** (`vi.mock`):
  - `@/infrastructure/session` provides `useSessionStore` (a `viewer` getter) and `sessionCredential()`.
  - `pinia`'s `storeToRefs` is overridden to return the `hasSession` ref.
  - `src/infrastructure/analytics-consent.ts` (mocked via the `@/infrastructure/analytics-consent.ts` alias) provides a consent store and `isAnalyticsConsentEnabled`.
  - `@/i18n` returns the locale `'it'`, an identity `translate`, and a stub `i18n`.
- **Mutable test state**: `hasSession`, `registered` (the credential), `viewer`, `analyticsConsentChoice` and `analyticsGuestConsentEnabled`. `noteActivity` is a `vi.fn()`. `beforeEach` resets all of them.
- **`signIn(token)`**: registers a credential that holds a session. Its `authorize` writes `Authorization: Bearer <token>`, or writes nothing when the token is empty, which models cookie mode.
- **`makeConfig(headers)`**: builds a minimal `InternalAxiosRequestConfig` stub with `asStub`.
- **`onRequest` tests** cover these behaviours:
  - Activity counting: a request counts as activity unless it carries the `Session-Passive` header.
  - Bearer token attached when signed in, and `Authorization` absent when anonymous or when the token is empty.
  - `Accept-Language` is always sent, including when anonymous.
  - The same config object is returned.
  - A `_askedBy` stamp is set from the current viewer id. An existing stamp on a replay is kept, and a guest gets no stamp.
  - `Analytics-Consent` values:

    | State | Header |
    |---|---|
    | Guest, flag on, granted | `'true'` |
    | Guest, flag on, denied | `'false'` |
    | Flag off | omitted |
    | Consent unknown | omitted |
    | Signed-in caller who denied | `'false'`, in either credential mode |
    | Signed-in caller with a stale granted choice | omitted |
- **`onRequest in cookie mode`**: with an empty token, no `Authorization` header is sent, and no "yes" consent is added for a signed-in caller.
- **`onRequestReject`**: rejects with the same error object it receives.

## Relationships
- Imports `asStub` from `tests/support/stub.ts` to build typed config and error stubs.
- Loads the interceptors with a top-level `await import(...)` after the mocks are registered.
- `src/infrastructure/utils/logger.ts` is a graph neighbor, but this file doesn't reference it directly.
- `tests/unit/app/forget-viewer-queries.spec.ts` is a neighbor with no direct reference here.

## Notes
- The interceptors must be imported after the `vi.mock` calls. `vi.hoisted` is used so `registered` and `viewer` exist when the mock factories run.
- The `@/i18n` mock must include `translate`, because `onResponseReject` calls it to build the 401 message. Without it the code throws before reaching the refresh logic.
- The `Bearer ` prefix matters because the backend splits the header on a space and takes index 1. Missing credentials must leave the header absent, not send `Bearer undefined`.
- Once signed in, the account's stored consent preference is authoritative, so a leftover guest-cookie "granted" choice never produces a `true` header.
