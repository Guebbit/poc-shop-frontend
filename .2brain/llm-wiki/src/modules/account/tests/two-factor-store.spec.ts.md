---
source: src/modules/account/tests/two-factor-store.spec.ts
source_sha256: 35583febbc5bfc0f04c8ac95eb31a79676a2d7d9042522cce37bf7f2569af1c9
context_sha256: 06e4fe70128315e8dd94242bc2f5032bf9450af436d1166e3c76aa4a633455d6
generated_at: 2026-12-14T10:32:45.075689+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/tests/two-factor-store.spec.ts

## Purpose
Unit tests for `useAccountTwoFactorStore()`. They cover the enrollment machine (setup → confirm → backup codes), the login-time challenge (send → submit, adopting the session on success), the `resendAfter` countdown, and a 429 that surfaces untouched so the view can branch on it. Only the HTTP transport is mocked, following the same pattern as `sessions.spec.ts` and `auth-session.spec.ts`.

## Key elements
- **`vi.mock('@/infrastructure/http')`**: replaces `orvalMutator` with a mock. It looks up a canned response by `"METHOD /url"` in the `responses` map. A `{ __reject }` entry makes the call reject. Any other entry resolves through `parseOrvalFixture(method, url, entry)`.
- **`responses`**: the per-test canned-response map. `beforeEach` resets it with `GET /account/2fa` (`STATUS_OFF`) and `GET /account` (an `accountView` for user `u1`/`ada`).
- **`RejectWith` / `isRejectWith`**: the rejection marker and its type guard.
- **`requestedUrls()`**: returns the URLs the mocked transport has seen, in call order.
- **`gateNextCall()`**: holds the next transport call open so a loading flag can be read mid-flight. It returns a release function.
- **`STATUS_OFF`**: the status answer for an account with two-factor disabled.
- **`beforeEach`**: sets a fresh Pinia and clears the mocks.
- **`describe` blocks visible**:
  - `fetchStatus` loads `store.status`.
  - `the enrollment machine` covers `setupMethod`, `confirmMethod`, `clearSetup`, `regenerateBackupCodes`, `removeMethod` and `disableAll`.

## Behaviors asserted (enrollment machine)
- A device method (e.g. `totp`) resolves with the secret and otpauth URI. The store never caches them: `store` has no `setup` property and `delivery` is undefined.
- A delivered method (e.g. `email`) resolves with the payload and also sets `store.delivery` and starts `secondsUntilResend` above 0. `clearSetup` resets the countdown to 0.
- Confirming the first factor resolves with backup codes and refreshes status. The store has no `confirmed` property. Confirming a second factor returns no `backupCodes`, only `backupCodesRemaining`.
- A 429 `TWO_FACTOR_RESEND_TOO_SOON` rejection still reaches the caller, but first starts the cooldown from `details.retryAfter`. A rejection without `retryAfter` leaves the cooldown at 0.
- When the status refetch fails after a successful `confirmMethod`, `regenerateBackupCodes`, `removeMethod` or `disableAll`, the call still resolves. This stops a retry from minting a second set of codes.

## Relationships
- **`src/modules/account/stores/two-factor.ts`**: the store under test, `useAccountTwoFactorStore`.
- **`src/modules/account/stores/credential.ts`** and **`src/modules/account/stores/deletion-restore.ts`**: imported alongside it (`useCredentialStore`, `useAccountDeletionRestoreStore`). The visible portion doesn't show how they are used.
- **`src/infrastructure/http/index.ts`**: `orvalMutator` is mocked here, and the mock is used to assert request URLs.
- **`tests/support/unit/wire-modules.ts`**: `wireModulesIntoCore()` is called at load time.
- **`tests/support/unit/orval-fixture-schema.ts`**: `parseOrvalFixture` validates canned responses against the contract. `contractRequest` is also imported.
- **`tests/support/unit/fixtures.ts`**: `aProblem(status, errors)` builds API error envelopes.
- **`tests/support/unit/account-view.ts`**: `accountView(...)` builds the profile response.
- **`tests/support/stub.ts`**: provides `asStub`.

## Notes
- Rejections are plain objects, matching what `onResponseReject` produces. An ESLint disable on `Promise.reject` is there on purpose.
- Tests return promises (`.then` chains) rather than using `async`/`await`.
- Responses go through `parseOrvalFixture`, so fixtures must satisfy the generated API schema (`@api/schemas`).
- The session store (`useSessionStore`) fetches the 2FA rules for every identified viewer, so specs that log someone in need an answer for `GET /account/2fa`.
