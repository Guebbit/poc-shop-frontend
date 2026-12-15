---
source: src/modules/account/tests/profile.spec.ts
source_sha256: bc6d2ae34656a2213fb1b1d1cb112901f3a77e9f667a649ec6b248ad4498e81c
context_sha256: da716328789f8c04c9fda7d362e6940436e1fe6b597d2c4b28f68ecad66fa3c5
generated_at: 2026-12-14T10:29:13.505722+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/tests/profile.spec.ts

## Purpose
Vitest unit tests for the account profile store (`useAccountProfileStore`). They cover fetching and updating the profile record, the locale preference, email-change requests, and related flows such as password change, email verification, account deletion and data export. Only the HTTP transport (`orvalMutator`) is mocked, with answers keyed by request URL. Everything above it (generated client, `session.ts`, the observability store, `useStructureRestApi`) runs for real.

## Key elements
- `wireModulesIntoCore()`: called at module load to wire the account module into the core before any test runs.
- `vi.mock('@/infrastructure/http')`: replaces `orvalMutator`. It builds a `METHOD /path` key and optionally waits on a `held[key]` promise. It then returns `responses[key]`, passing a `File` through unchanged and parsing anything else with `parseOrvalFixture`.
- `responses`: per-test map of default answers, rebuilt in `beforeEach`. It covers login, `GET`/`PATCH`/`DELETE /account`, restore, password, email-verification, email-change (request, confirm, undo) and export (request, status, file download). Tests override single entries.
- `held`: per-test map of pending requests. It lets a case change who is signed in before an answer lands.
- `requestedUrls()`: returns every URL handed to the transport, in order.
- `USER`, `EXPORT`, `EXPORT_DOCUMENT`: fixtures for the user record, the export status, and the export file's contents. `EXPORT_DOCUMENT` is built with `contractBody(schemas.DownloadAccountExportResponse, …)`.
- Describe blocks visible here:
  - `fetchProfile`: selects the id that updates use, and publishes the viewer to the session store without a login.
  - The idle clock a profile answer carries: `activity` reaches `useCredentialStore().idle` (`timeoutMs` 1,800,000) and the session viewer.
  - `updateProfile`: rejects with `'invalid user'` when no profile is loaded. Otherwise it sends a `PATCH /account` that carries only user-owned fields (`username`, `locale`, `phone`, `website`, `analyticsConsent`), so `role` is dropped.
  - `requestEmailChange`: makes a single `POST /account/email-change`, then refetches, with no PATCH.
  - `locale preference`: persists the language via `PATCH /account`.

## Relationships
- `src/modules/account/stores/profile.ts`: the store under test.
- `src/modules/account/stores/auth.ts`: `useAccountAuthStore().login` establishes a real session for cases that need one (the `updateOwnRole` refetch, deletion not touching the session yet).
- `src/modules/account/stores/credential.ts`: `useCredentialStore().idle` is asserted for the idle-timeout data.
- `src/infrastructure/http/index.ts`: its `orvalMutator` export is mocked, and its calls are inspected to assert methods, URLs and bodies.
- `tests/support/unit/wire-modules.ts`: provides `wireModulesIntoCore`.
- `tests/support/unit/orval-fixture-schema.ts`: provides `contractBody`, `contractRequest` and `parseOrvalFixture`. These validate fixtures and outgoing request bodies against the generated `@api/schemas`.
- `tests/support/unit/account-view.ts`: `accountView()` builds the `GET /account` and email-change answers.
- It also imports `useSessionStore`, `useAnalyticsConsentStore` and `useObservabilityStore` from `@/infrastructure`. The session store's `viewer` is asserted, and the other two are real collaborators.
- Other imports: `@guebbit/js-toolkit` (cookie helpers), `pinia`, and the `AccountView` type from `@types`.

## Notes
- Each test gets a fresh Pinia and fresh `responses`/`held`, so tests don't leak state.
- Fixtures and request bodies are checked against the generated API schemas, so a fixture that breaks the contract fails the test.
- The `PATCH` write is located with `.find`, not by taking the last call, because `updateProfile` refetches afterwards and the last call is a `GET`.
- Self-service goes through `PATCH /account`, never the admin `/users/{id}` endpoint, which would return 403 for non-admins.
