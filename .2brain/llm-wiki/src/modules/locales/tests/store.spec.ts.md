---
source: src/modules/locales/tests/store.spec.ts
generated_at: 2026-12-19T11:28:28.248618+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/locales/tests/store.spec.ts

## Purpose
Vitest unit tests for `useLocalesStore`, the locales store imported from `../store.ts`. They mock the HTTP transport (`orvalMutator`) and assert on the `METHOD path` calls the store makes. The mock returns canned responses keyed by `METHOD path`, the same pattern as the inventory spec. The tests pin two behaviours:
- A language has one shape everywhere, so a write folds its answer into the list without refetching the manifest.
- Entry writes keep the toolkit's search cache honest. Create resets it, and edit patches the record in place.

## Key elements
- `LANGUAGE`, `ENTRY`: fixtures for a Spanish language and a stored entry row.
- `responses`: per-test map of `METHOD path` to canned payload. It is rebuilt in `beforeEach` and covers the `/locales`, `/locales/es`, `/locales/apps` and `/locales/es/apps/<app>/entries` endpoints, among others. Delete endpoints are bodyless (`undefined`).
- `vi.mock('@/infrastructure/http', …)`: replaces `orvalMutator` with a function that returns `parseOrvalFixture(method, url, responses[key])`.
- `requestedUrls()`: lists the `METHOD path` of every mocked call so far, in order.
- `readAllAppsList(tag)`: simulates a read of the all-apps entries list that holds an ETag, by calling `onEtagResponse`.
- `beforeEach`: sets a fresh Pinia and calls `vi.resetAllMocks()`. It uses `reset` rather than `clear` because one test swaps the mock implementation.
- Test groups:
  - `fetchLanguages`: replaces the manifest and sets the default and fallback locales.
  - `fetchLanguage`: reads one language and folds it into the list without fetching the manifest.
  - `language writes`:
    - Create adds the answer to the list with no refetch.
    - Edit never sends `tag` in the body (checked with `contractRequest` against `schemas.UpdateLocaleBody`).
    - Edit replaces the row of the same tag instead of adding a second.
    - Remove drops the language from the list.
  - `entry writes`:
    - `addEntry` does a POST followed by a refresh `GET /locales/es/entries`.
    - `editEntry` sends only `value` in the body (`ReplaceLocaleEntryBody`).
    - `importEntries` routes `merge` to PATCH and `replace` to PUT.
    - The app is named in the path. The body is only `{ entries: { key: value } }` (`UpdateLocaleEntriesBody`).
  - `importEntries and If-Match`:
    - Neither import mode sends an `If-Match` header, even when an ETag is held.
    - An import drops the ETag held for the target app's entries URL.
    - Add and edit still resolve when the refresh read rejects with a 500.
    - A further test, "sends no refresh read when the write itself failed", is cut off in the source shown here.

## Relationships
- `src/infrastructure/http/index.ts`: `orvalMutator` is mocked here, and the tests inspect the calls it received. The spec also imports the ETag helpers `clearEtags`, `knownEtag` and `onEtagResponse` from the `etag.ts` module in the same directory.
- `src/modules/locales/store.ts`: the system under test (`useLocalesStore`).
- `tests/support/unit/wire-modules.ts`: `wireModulesIntoCore()` is called at module load.
- `tests/support/unit/orval-fixture-schema.ts`: `parseOrvalFixture` validates the canned responses, and `contractRequest` validates the request bodies against the `@api/schemas` Zod schemas.
- `tests/support/stub.ts`: `asStub<AxiosResponse>` builds partial Axios responses for the ETag helpers.

## Notes
- Calls are inspected two ways: the first argument of a call is the request config, and the second carries the headers.
- The `DELETE` fixtures are `undefined` on purpose, to match the real contract of having no `data`.
