---
source: src/modules/api-keys/store.ts
source_sha256: 817fd890afad6905a4e7c1d321352db8a8a91381523ae80230358a1903b78c03
context_sha256: 319a8f0f8c3112720f8c9fe69e6a71458b2062f636886b8cc201d1b1a53d65ea
generated_at: 2026-12-19T11:19:42.942807+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/api-keys/store.ts

## Purpose
Pinia store (`api-keys`) for machine-to-machine credentials: list, mint, and revoke. It wraps a single `useStructureCrudApi` instance (search only) and adds two hand-written actions. These exist because the generic create/remove paths would cache the plaintext secret from a mint response in store state.

## Key elements
- **`useApiKeysStore`**: the Pinia store, defined with `defineStore('api-keys', ...)`.
- **`ApiKeyFilters`**: search criteria type with only an optional `sort` string (the JSON:API sort grammar as one CSV, as held in a URL).
- **`maxExpiresAt`**: a `ref` set from each list response's `maxExpiresAt`. It is the latest `expiresAt` a mint accepts. It is undefined until the list has loaded, and the server's 422 is the real guard.
- **Search function**: calls `listApiKeys` with `page`, `pageSize` and `sort`. The sort goes through `sortTokensOf(..., ApiKeySortItem)`. It returns `items` and `meta.totalItems`.
- **`mintCredential(data)`**: runs `createApiKey` inside `fetchAny`, so nothing is cached automatically. It strips `secret` from the response. It then caches the rest through `editApiKeyRecord`, with `status: 'active'` and `actions.revoke` taken from `useSessionStore().can('delete', 'ApiKey')`. It returns the full response, secret included, so the create view can show the one-time reveal modal.
- **`revokeCredential(id)`**: calls `revokeApiKey(id)` through `fetchAny`. The API answers 204 with no body. It then patches the cached row by hand with `revokedAt` (a local timestamp), `status: 'revoked'` and `actions.revoke: false`.
- **Re-exports from the CRUD helper**: `apiKeys` (dictionary), `apiKeysList`, `addApiKeyRecord`, `filters`, `loading`, `pageCurrent`, `pageSize`, `pageTotal`, `pageItemList` and `watchApiKeysSearch`.

## Relationships
- Uses `useStructureCrudApi` from `@guebbit/vue-toolkit`, plus the shared `queryClient` and `sortTokensOf` from `@/infrastructure`.
- Calls `listApiKeys`, `createApiKey`, `revokeApiKey` and `ApiKeySortItem` from `@api`, and uses the `ApiKey` and `CreateApiKeyRequest` types from `@types`.
- Reads `useSessionStore().can(...)` to set the revoke action on a new key.
- Consumed by `src/modules/api-keys/views/ApiKeysList.vue` (list and revoke) and `src/modules/api-keys/views/ApiKeyCreate.vue` (mint and reveal). It is exported through `src/modules/api-keys/index.ts`.
- Tested by `src/modules/api-keys/tests/store.spec.ts` and `src/modules/api-keys/tests/api-key-create-view.spec.ts`.

## Notes
- The secret must never be stored in the store. Callers of `mintCredential` must not persist it beyond the reveal modal. `src/modules/webhooks/store.ts`'s `createSubscription` follows the same pattern.
- The scrub-and-cache step sits inside the callback passed to `fetchAny`, not in a `.then` after it. `fetchAny` widens its return type to `| undefined` for its cached path, and this call passes no `key`, so that case cannot occur here.
- `revokeCredential` passes `false` as the `create` argument to `editRecord`. This is required: `editRecord` defaults to `create: true`, which would insert a ghost record holding only `revokedAt` if the id were not cached.
- The store deliberately has no `list`, `get`, `update`, `create` or `remove` operations. The screens only read the list, nothing updates a key, and create and remove need the scrubbing described above.
- A newly minted row is only a local approximation. The mint response has no status or `actions`, and the next list read replaces the row with the server's data.
