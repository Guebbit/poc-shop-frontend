---
source: src/modules/locales/tests/store.spec.ts
generated_at: 2026-12-14T11:29:38.766153+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/locales/tests/store.spec.ts

## Purpose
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
