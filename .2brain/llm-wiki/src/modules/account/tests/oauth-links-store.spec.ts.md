---
source: src/modules/account/tests/oauth-links-store.spec.ts
generated_at: 2026-12-14T10:24:52.274455+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/tests/oauth-links-store.spec.ts

## Purpose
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
- `tests/support/stub.ts`: `asStub` builds partial `SessionViewer` objects.
- `tests/support/unit/wire-modules.ts`: `wireModulesIntoCore()` is called at module load, before the store is used.
- `tests/support/unit/account-view.ts`: `accountView` builds the `GET /account` fixture.
- `tests/support/unit/orval-fixture-schema.ts`: `parseOrvalFixture` checks fixtures against the API schema, both in the mock and in `linksOf`.

## Notes
- The fixture-based mock goes through `parseOrvalFixture`. The "no consent URL" test overrides the transport with `mockImplementationOnce(() => Promise.resolve({}))` to bypass that parsing.
- The race tests use `Promise.withResolvers` and `mockImplementationOnce` to control the order in which responses arrive.
- Session-change assertions use `useSessionStore().setViewer` (imported from `@/infrastructure/session.ts`) and await `nextTick()` so the store's reaction to the viewer change can run.
