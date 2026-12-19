---
source: src/modules/account/tests/oauth-links-store.spec.ts
generated_at: 2026-12-19T11:12:50.883762+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/tests/oauth-links-store.spec.ts

## Purpose
Unit tests for the account module's connected-providers (OAuth links) store. They cover listing links, unlinking a provider, starting a provider link, and how the store behaves when the signed-in person changes or requests resolve out of order. Only the HTTP transport is mocked, keyed by request URL, following the same pattern as `sessions.spec.ts`.

## Key elements
- `wireModulesIntoCore()`: called at module load, before the mock and the tests.
- `responses`: a per-endpoint map of canned answers, keyed `METHOD url`. `beforeEach` resets it with fixtures for `GET /account`, `GET /account/oauth/links`, `DELETE /account/oauth/links/google` and `POST /account/oauth/links/google`.
- `vi.mock('@/infrastructure/http')`: replaces `orvalMutator` with a function that looks up `responses` and runs the result through `parseOrvalFixture`.
- `requests()`: returns the transport calls seen so far as `METHOD url` strings, in order.
- `person(id)`: builds a stub `SessionViewer`.
- `linksOf(provider)`: builds a parsed links answer holding one provider.
- `describe('useAccountOAuthLinksStore')`:
  - `fetchLinks` keeps each provider and its `connectedAt`.
  - `unlinkProvider` sends the DELETE, keeps the links from the answer, and re-reads `/account` without re-reading the list. The test comment says the write dropped the tag held for `/account`.
- `describe('startProviderLink')`:
  - It POSTs to `/account/oauth/links/google` with `params` `{ continue, locale }`. It returns the `authorizeUrl`.
  - It rejects with "no consent URL" when the answer has no URL.
- `describe('the connected providers of the person who left')`:
  - Links are cleared when the session viewer changes to a different id. They are kept when the same id is set again, as on a refresh.
  - When two `fetchLinks` calls overlap, the newer read wins even if the older one resolves last.
  - An unlink answer for the previous person that arrives late does not populate the next person's list.

## Relationships
- `src/modules/account/stores/oauth-links.ts`: the unit under test, via `useAccountOAuthLinksStore` and `startProviderLink`.
- `src/infrastructure/http/index.ts`: its `orvalMutator` export is mocked, and the tests assert on the calls made to it.
- `tests/support/stub.ts`: `asStub` builds partial `SessionViewer` objects.
- `tests/support/unit/wire-modules.ts`: `wireModulesIntoCore` wires the modules into core.
- `tests/support/unit/account-view.ts`: `accountView` builds the `GET /account` fixture.
- `tests/support/unit/orval-fixture-schema.ts`: `parseOrvalFixture` validates and parses the mocked responses against the schema for the given method and URL.

## Notes
- `vi.mock` is hoisted by Vitest. The factory reads `responses` and `parseOrvalFixture` only when it is called, so the `let responses` declaration is safe.
- The "no consent URL" test also uses `mockImplementationOnce` to return `{}` directly. This bypasses `parseOrvalFixture`, so the answer is not schema-validated.
- The race tests use `Promise.withResolvers` with `mockImplementationOnce` to control the order in which responses resolve.
- The person-change tests use `useSessionStore().setViewer` from `@/infrastructure/session.ts` to simulate sign-in and sign-out.
