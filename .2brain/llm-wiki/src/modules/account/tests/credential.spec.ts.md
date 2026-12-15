---
source: src/modules/account/tests/credential.spec.ts
source_sha256: 2bf5bad917ade5a4ee9cf0bcdbe2e3680f9ff5eac7900dfce14abf03bdba4cb7
context_sha256: ab9f10f6ce8c664fbd35aed287852bc7c8d131f956222b594eb7840d2ec32246
generated_at: 2026-12-14T10:19:58.391694+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/tests/credential.spec.ts

## Purpose
Unit tests for the account module's credential store (`src/modules/account/stores/credential.ts`). The store holds the token or cookie that proves a session, and handles refresh, the viewer read, cross-tab sync and every way a session ends. The core session store (`viewer`, tenant rules, `isAuth`) is real, because `isAuth` derives from a held session plus a viewer. Only `@api` is mocked, at the network boundary.

## Key elements
- **`viewOf(tenant, overrides)`**: builds a `GET /account` response body with exactly the given tenant rules. It wraps `accountView(anAccount(...))` in `contractBody` against `schemas.GetAccountResponse`, so fixtures are checked against the API contract.
- **Mocks**: `getAccountMock`, `refreshTokenMock`, `getConfigMock`, `logoutMock` and `logoutAllMock` are deliberately untyped `vi.fn()`s. `vi.mock('@api', ...)` forwards `getAccount`, `getConfig`, `refreshToken`, `logout` and `logoutAll` to them. `touchSession` is a fixed resolved promise.
- **Dynamic imports**: `useSessionStore`, `useCredentialStore` and `accountModule` are imported after the mocks are set up. `wireSessionCredential(accountModule.session)` then wires the module's credential into the core.
- **`signedIn()`**: helper that sets an access token and a viewer, which is what `isAuth` needs. It returns the credential store.
- **Top-level `beforeEach`**: creates a fresh Pinia, calls `resetConfig()`, clears mocks, and defaults `getAccount` to an empty-tenant view and logout/logoutAll to resolved.
- **`cookieJar()`**: reads `document.cookie` (real in jsdom) into a plain map.
- **`describe('setAccessToken …')`**:
  - It clears the session in `beforeEach`.
  - It checks that no `isAuth` cookie is written, because the backend sets that one.
  - It checks the `rememberMe` marker is set only when remember was chosen.
  - It checks the marker's cookie lifetime follows the server's longest tier, 14 days in the test.
  - It checks the marker survives a refresh that doesn't pass `remember`.
  - It checks a later non-remember login does not start a marker.
  - A nested block checks the `Secure` attribute is added over https and absent over http, by spying on `Document.prototype.cookie`'s setter.
- **`describe('loadViewer')`**: checks that `thumbnailUrl` and `imageUrl` are projected into the viewer, and that `thumbnailUrl` is undefined when the account has none. It checks `verified` is true or false depending on `verifiedAt`. It also checks the tenant rules come from the same `GET /account` answer, so the reload path restores the viewer's abilities. The visible content ends partway through this block.

## Relationships
- `tests/support/unit/orval-fixture-schema.ts`: supplies `contractBody`.
- `tests/support/unit/fixtures-account.ts`: supplies `anAccount`.
- `tests/support/unit/account-view.ts`: supplies `accountView`.
- `tests/support/unit/fixtures.ts`: supplies `aProblem`.
- `tests/support/unit/config-answer.ts`: supplies `configAnswer`.
- `tests/support/unit/fake-session.ts`: supplies `wireSessionCredential`.
- `tests/support/stub.ts`: supplies `asStub`.

## Notes
- jsdom keeps `document.cookie` for the whole file, not per test. Tests that care about cookie state call `useCredentialStore().clearSession()` first, rather than assigning to `document.cookie` directly.
- The `Secure` tests spy on the underlying `Document.prototype` setter and forward to the native one. jsdom enforces `Secure` against its own http origin, so a raw cookie read would look the same whether or not the app asked for the flag.
- The mocks are untyped on purpose, and each forwarding arrow carries an eslint disable for `no-unsafe-return`.
