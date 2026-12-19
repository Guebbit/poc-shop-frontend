---
source: src/modules/locales/tests/store.spec.ts
<<<<<<< HEAD
generated_at: 2026-12-14T11:29:38.766153+00:00
=======
source_sha256: 009d982c664a8fbad0449514bbf5896f00ea91f7b450098ef4d6567d738e7886
context_sha256: a05f0eec3aaa19d9e03746ed01958e63df98ed78e631dd1470e31cea0d451949
generated_at: 2026-12-19T06:19:22.070251+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# src/modules/locales/tests/store.spec.ts

## Purpose
<<<<<<< HEAD
Vitest unit spec for the locales Pinia store (`useLocalesStore`). It mocks the HTTP transport (`orvalMutator`) with canned responses keyed by `METHOD path` and asserts on which URLs the store requested and how it folded the answers into its state. It follows the same transport-mock pattern as the inventory spec.

## Key elements
- **`LANGUAGE` / `ENTRY`**: fixtures for a language (tag `es`, with `actions`, `revision` and so on) and a stored entry row.
- **`responses`**: a per-test table of canned answers, rebuilt in `beforeEach`. It covers the `/locales` endpoints, the entry endpoints, and bodyless `DELETE`s that return `undefined`.
- **`vi.mock('@/infrastructure/http')`**: replaces `orvalMutator`. It looks up `responses[key]` and passes the result through `parseOrvalFixture`.
- **`requestedUrls()`**: returns the `METHOD path` of every mocked call, in order.
- **`readAllAppsList(tag)`**: simulates a read of the all-apps entries list by feeding an ETag to `onEtagResponse`.
- **`beforeEach`**: sets up a fresh Pinia and calls `vi.resetAllMocks()`. It uses `reset` rather than `clear` so the table-driven implementation is restored after a test swaps it.
- **Test groups**:
  - `fetchLanguages`: replaces the manifest and sets the default and fallback locales.
  - `fetchLanguage`: folds a single language into the list without fetching the manifest.
  - `language writes`:
    - Create adds the answer to the list with no refetch.
    - Edit never sends `tag` in the body.
    - Edit replaces the row of the same tag instead of adding a second.
    - Remove drops the language from the list.
  - `entry writes`:
    - `addEntry` posts the entry, then re-reads `GET /locales/es/entries`.
    - `editEntry` sends only the value, so the key stays out of the body.
    - `importEntries` sends `merge` as `PATCH` and `replace` as `PUT`.
    - The app is named in the path, and the body is only `{ entries: { key: text } }`.
  - `importEntries and If-Match`:
    - Imports send no `If-Match` header, even when an ETag is held.
    - An import drops the ETag held for the target app's entries URL.
    - `addEntry` and `editEntry` still resolve when the refresh read rejects with a 500.
    - A further test begins "sends no refresh read when the write itself failed". Its body is cut off in the source I was given.

## Relationships
- **`src/infrastructure/http/index.ts`**: `orvalMutator` is mocked here via `@/infrastructure/http`, and the spec inspects its recorded calls.
- **`src/modules/locales/store.ts`**: the subject under test (`useLocalesStore`).
- **`tests/support/stub.ts`**: `asStub` builds partial `AxiosResponse` objects.
- **`tests/support/unit/wire-modules.ts`**: `wireModulesIntoCore()` is called at module load to wire modules into core.
- **`tests/support/unit/orval-fixture-schema.ts`**:
  - `parseOrvalFixture` validates the canned responses.
  - `contractRequest` validates request bodies against the `@api/schemas` Zod schemas (`UpdateLocaleBody`, `ReplaceLocaleEntryBody`, `UpdateLocaleEntriesBody`).

## Notes
- Success responses are parsed through the API contract, so a fixture that drifts from the schema fails the test.
- Delete endpoints are deliberately bodyless (`undefined`), matching the real contract.
- The spec's header comment says entry writes keep the toolkit's search cache honest: create resets it and edit patches the record in place. The visible tests mainly check the follow-up refresh read.
- The ETag helpers (`clearEtags`, `knownEtag`, `onEtagResponse`) come from `@/infrastructure/http/etag.ts` and run as real code, not mocked, in the `If-Match` tests.
=======
Vitest unit tests for the locales Pinia store (`useLocalesStore`). They mock the HTTP transport (`orvalMutator`) with canned responses keyed by `METHOD path`, then assert on the store's state and on which requests were made. This is the same transport-mock pattern as the inventory spec.

The header says the tests pin two behaviours:
- A language has one shape everywhere, so a write folds its answer into the list without refetching the manifest.
- Entry writes keep the toolkit's search cache honest. Create resets it, and edit patches the record in place.

## Key elements
- `LANGUAGE` and `ENTRY` are fixture objects (Spanish language, `locale-entry-1`) that the mocked endpoints return.
- `responses` is a per-test table of canned replies, rebuilt in `beforeEach`. It covers the `/locales` endpoints, the per-app entry endpoints, and the all-apps `GET /locales/es/entries` page. The DELETE endpoints have no body (`undefined`).
- `vi.mock('@/infrastructure/http')` replaces `orvalMutator`. It looks up `responses[METHOD url]` and passes the result through `parseOrvalFixture`.
- `requestedUrls()` returns the ordered list of `METHOD path` strings the mock received.
- `readAllAppsList(tag)` simulates a read of the all-apps list by feeding an ETag to `onEtagResponse`.
- `describe` blocks:
  - `fetchLanguages`: replaces the manifest and sets `defaultLocale` and `fallbackLocale`.
  - `fetchLanguage`: reads one language into the list with no manifest call.
  - `language writes`:
    - Create adds the answer to the list with a single POST.
    - Edit never sends `tag` in the body (checked with `contractRequest` against `schemas.UpdateLocaleBody`).
    - Edit replaces the row of the same tag instead of adding a second.
    - Remove drops the language from the list.
  - `entry writes`:
    - `addEntry` does a POST, then re-reads `GET /locales/es/entries`.
    - `editEntry` sends only `value` (checked against `ReplaceLocaleEntryBody`).
    - `importEntries` sends a merge as PATCH and a replace as PUT.
    - The app id goes in the path, and the body is `{ entries: { key: text } }` (checked against `UpdateLocaleEntriesBody`).
  - `importEntries and If-Match`:
    - Neither merge nor replace sends an `If-Match` header, even when an ETag is held.
    - The ETag held for the target app's entries URL is dropped after an import.
    - `addEntry` and `editEntry` still resolve when the refresh read rejects with a 500.
    - A further test, "sends no refresh read when the write itself failed", is cut off in the source provided, so its body is not described here.

## Relationships
- `src/modules/locales/store.ts`: the unit under test (`useLocalesStore`).
- `src/infrastructure/http/index.ts`: its `orvalMutator` is mocked.
- `tests/support/stub.ts`: `asStub` builds partial `AxiosResponse` objects for `onEtagResponse`.
- `tests/support/unit/wire-modules.ts`: `wireModulesIntoCore()` is called once at module load, before the tests.
- `tests/support/unit/orval-fixture-schema.ts`: `parseOrvalFixture` validates the canned responses. `contractRequest` validates request bodies against the `@api/schemas` Zod schemas.

## Notes
- `beforeEach` uses `vi.resetAllMocks()` rather than `clear`. The 500 test swaps the mock implementation, and a reset restores the table-driven one for later tests.
- The `DELETE` endpoints deliberately return no `data`, matching the real contract.
- Test names are in `describe`/`it` form, and the tests return promises (`.then` chains) instead of using `async`/`await`.
>>>>>>> core
