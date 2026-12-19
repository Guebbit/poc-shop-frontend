---
source: src/modules/account/tests/oauth-links-store.spec.ts
<<<<<<< HEAD
generated_at: 2026-12-14T10:24:52.274455+00:00
=======
generated_at: 2026-12-19T06:14:57.155605+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/tests/oauth-links-store.spec.ts

## Purpose
<<<<<<< HEAD
Unit tests for the account module's connected-providers (OAuth links) store. They cover listing links, unlinking a provider (which reloads the profile), starting a provider link, and clearing or ignoring stale data when the signed-in person changes or requests race. Only the HTTP transport is mocked, keyed by request URL, the same pattern as `sessions.spec.ts`.

## Key elements
- `responses`: a per-test map of `"METHOD url"` to fixture payloads. It is reset in `beforeEach` with canned answers for `GET /account`, `GET /account/oauth/links`, `DELETE /account/oauth/links/google` and `POST /account/oauth/links/google`.
- `vi.mock('@/infrastructure/http')`: replaces `orvalMutator` with a function that looks up `responses` and runs the payload through `parseOrvalFixture`.
- `requests()`: lists the `METHOD url` strings the mocked transport received, in order.
- `person(id)` and `linksOf(provider)`: helpers that build a stub session viewer and a parsed links response.
- `describe('useAccountOAuthLinksStore')`:
  - `fetchLinks` stores `links` with their `connectedAt` values.
  - `unlinkProvider` issues `GET links`, `DELETE`, then `GET /account`. It does not re-read the list. It keeps the links from the delete answer, which is empty here.
- `describe('startProviderLink')`:
  - It POSTs to `/account/oauth/links/google` with `params` `{ continue, locale }`.
  - It returns `authorizeUrl`.
  - It rejects with `'no consent URL'` when the answer has no URL.
- `describe('the connected providers of the person who left')`:
  - Links are cleared when the session viewer changes to a different id, but kept when the same id is re-set (a refresh).
  - With two overlapping `fetchLinks` calls, the newer read wins even if the older one resolves last.
  - An unlink answer still in flight for a previous person does not populate the next person's list.

## Relationships
- `src/modules/account/stores/oauth-links.ts`: the code under test (`useAccountOAuthLinksStore`, `startProviderLink`).
- `src/infrastructure/http/index.ts`: `orvalMutator` is mocked here to stand in for the network.
=======
Unit tests for the account module's connected-providers (OAuth links) store. They cover listing links, unlinking a provider, starting a provider link, and how the store behaves when the signed-in person changes or requests resolve out of order. Only the HTTP transport is mocked, keyed by request URL, following the same pattern as `sessions.spec.ts`.

## Key elements
- `responses`: a per-test map of `"METHOD url"` to a canned response. `beforeEach` resets it with fixtures for `GET /account`, `GET /account/oauth/links`, `DELETE /account/oauth/links/google` and `POST /account/oauth/links/google`.
- `vi.mock('@/infrastructure/http')`: replaces `orvalMutator`. It looks up `responses[key]` and passes it through `parseOrvalFixture`.
- `requests()`: returns the recorded transport calls as ordered `METHOD url` strings.
- `person(id)`: a stubbed `SessionViewer` with the given id.
- `linksOf(provider)`: a parsed `GET /account/oauth/links` answer holding one provider.
- `describe('useAccountOAuthLinksStore')`:
  - `fetchLinks` keeps each provider and its `connectedAt`.
  - `unlinkProvider` sends `DELETE`, keeps the links from the answer, and re-reads `GET /account`. It does not re-read the list.
- `describe('startProviderLink')`:
  - It POSTs to the provider and returns the `authorizeUrl`. The `continue` and `locale` params are sent as `params`.
  - It rejects with "no consent URL" when the server returns no URL.
- `describe('the connected providers of the person who left')`:
  - Links are cleared when the viewer id changes, but kept when the same id is set again with a changed email.
  - When two overlapping `fetchLinks` calls resolve in reverse order, the newer read wins.
  - An unlink answer that arrives after the viewer has changed does not populate the next person's list.

## Relationships
- `src/modules/account/stores/oauth-links.ts`: the module under test. It supplies `useAccountOAuthLinksStore` and `startProviderLink`.
- `src/infrastructure/http/index.ts`: its `orvalMutator` is mocked, and the tests assert on its calls.
>>>>>>> core
- `tests/support/stub.ts`: `asStub` builds partial `SessionViewer` objects.
- `tests/support/unit/wire-modules.ts`: `wireModulesIntoCore()` is called at module load, before the store is used.
- `tests/support/unit/account-view.ts`: `accountView` builds the `GET /account` fixture.
<<<<<<< HEAD
- `tests/support/unit/orval-fixture-schema.ts`: `parseOrvalFixture` checks fixtures against the API schema, both in the mock and in `linksOf`.

## Notes
- The fixture-based mock goes through `parseOrvalFixture`. The "no consent URL" test overrides the transport with `mockImplementationOnce(() => Promise.resolve({}))` to bypass that parsing.
- The race tests use `Promise.withResolvers` and `mockImplementationOnce` to control the order in which responses arrive.
- Session-change assertions use `useSessionStore().setViewer` (imported from `@/infrastructure/session.ts`) and await `nextTick()` so the store's reaction to the viewer change can run.
=======
- `tests/support/unit/orval-fixture-schema.ts`: `parseOrvalFixture` checks fixtures against the schema for the given method and URL.

## Notes
- A fresh Pinia is created and mocks are cleared in each `beforeEach`.
- The viewer changes in the tests go through `useSessionStore().setViewer`, imported from `@/infrastructure/session.ts`.
- Race tests use `Promise.withResolvers` with `mockImplementationOnce` to control the order in which responses land.
- The "no consent URL" test overrides the transport with `mockImplementationOnce(() => Promise.resolve({}))`, which bypasses fixture parsing.
>>>>>>> core
