---
source: src/modules/api-keys/tests/store.spec.ts
source_sha256: 153f50a52932e966e0c3e6b82705d4caba4fff302941ff1429c910d2cb4e6310
context_sha256: 1df1772bb897fa6e75c6db51438b540cb28848ed7526296640d5365d6b604828
generated_at: 2026-12-14T10:46:14.256405+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/api-keys/tests/store.spec.ts

## Purpose

Unit tests for the api-keys Pinia store (`useApiKeysStore`). They mock `orvalMutator` directly and inspect the raw requests the store's actions send, following the same shape as `src/modules/webhooks/tests/store.spec.ts`. The file covers behavior unique to this store: the plaintext secret returned by a mint must reach the caller but never be left in cached state, and revoking patches the cached row by hand because the revoke response has no updated record.

## Key elements

- **`API_KEY`**: fixture for a list-row record (public prefix only, `status: 'active'`, `actions.revoke: true`).
- **`MINTED`**: fixture for a mint response. It has the key's own fields plus `secret`, and no `status` or `actions`.
- **`vi.mock('@/infrastructure/http')`**: replaces `orvalMutator` with a default implementation that runs the response through `parseOrvalFixture`. It returns `MINTED` for non-DELETE calls and `undefined` for DELETE. The comment notes that GET/search tests install their own mocks.
- **`lastRequest()` / `lastBody(schema)`**: return the config of the most recent `orvalMutator` call, and its body validated via `contractRequest` against a zod schema.
- **`respondOnceWith(data)`**: makes the next call answer with `data` verbatim, used for the secret-carrying mint envelope.
- **`answerWithEmptyPage()`**: makes every call answer with an empty list page.
- **Test groups**:
  - `mintCredential`:
    - POSTs to `/api-keys`, with the body checked against `schemas.CreateApiKeyBody`.
    - Returns the secret to the caller.
    - Does not store the secret: it is absent from `JSON.stringify(store.apiKeys)` and from the cached record.
    - Still caches the credential, with `status: 'active'` and a boolean `actions.revoke`.
  - `revokeCredential`:
    - Sends DELETE to `/api-keys/key1`.
    - Patches the seeded cached row with a string `revokedAt`, `status: 'revoked'` and `actions.revoke: false`, without refetching.
    - Does not create a record for an id that was never cached.
  - `search`:
    - `watchApiKeysSearch().search()` hits GET `/api-keys` and populates `apiKeysList` and `maxExpiresAt`.
    - A valid sort (`-lastUsedAt`) is sent as `sort: ['-lastUsedAt']`.
    - An unknown sort (`price`) is dropped from the params.

## Relationships

- **`src/modules/api-keys/store.ts`**: the subject under test. The tests use `useApiKeysStore`, `mintCredential`, `revokeCredential`, `addApiKeyRecord`, `watchApiKeysSearch`, `apiKeys`, `apiKeysList`, `maxExpiresAt` and `filters`.
- **`src/infrastructure/http/index.ts`**: its `orvalMutator` export is mocked for the whole file. The tests assert on the calls the store makes to it.
- **`tests/support/unit/orval-fixture-schema.ts`**: provides `parseOrvalFixture`, used to build mocked responses, and `contractRequest`, used to validate request bodies.
- **`tests/support/unit/wire-modules.ts`**: `wireModulesIntoCore()` is called once at module load, before the tests run.

## Notes

- Each `it` returns its promise chain instead of awaiting it. Vitest fails a test whose returned promise rejects, so assertions inside `.then` are binding.
- `beforeEach` installs a fresh Pinia and calls `vi.clearAllMocks()`. `clearAllMocks` does not remove implementations installed with `mockImplementation`, so tests that need a specific response install their own, as the search tests do.
- The revoke "patches cached row" test seeds the cache by hand with `addApiKeyRecord` rather than through a search.
