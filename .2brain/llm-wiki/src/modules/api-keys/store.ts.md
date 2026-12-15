---
source: src/modules/api-keys/store.ts
generated_at: 2026-12-14T10:44:20.275010+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/api-keys/store.ts

## Purpose
Pinia store (`api-keys`) for machine-to-machine credentials. It wraps one `useStructureCrudApi` instance for searching/paginating the list, plus two hand-written actions, mint and revoke. These exist because the generic create/remove paths would either cache the one-time plaintext `secret` in store state or can't handle the body-less revoke response.

## Key elements
- `useApiKeysStore`: the Pinia store, exported as the main entry point.
- `ApiKeyFilters`: search criteria type with only `sort?: string` (a CSV sort string, as held in a URL). Pagination is handled separately.
- `maxExpiresAt` (ref): the latest `expiresAt` a mint accepts, taken from the most recent list response. It is `undefined` until the list loads.
- Search handler: calls `listApiKeys` with `page`, `pageSize` and `sort` (normalised via `sortTokensOf(..., ApiKeySortItem)`). It sets `maxExpiresAt` and returns `{ items, totalItems }` from `meta.totalItems`.
- `mintCredential(data)`: calls `createApiKey` inside `fetchAny` (no caching). It strips `secret`, then caches the remaining fields via `editRecord` with `status: 'active'` and `actions.revoke` set from `useSessionStore().can('delete', 'ApiKey')`. It returns the full response, secret included, so the caller can show the one-time reveal modal.
- `revokeCredential(id)`: calls `revokeApiKey` inside `fetchAny`. On success it patches the cached row locally with `revokedAt` (now), `status: 'revoked'` and `actions.revoke: false`.
- Re-exported from the generic CRUD API: `apiKeys` (dictionary), `apiKeysList`, `addApiKeyRecord`, `filters`, `loading`, `pageCurrent`, `pageSize`, `pageTotal`, `pageItemList`, `watchApiKeysSearch`.

## Relationships
- Uses `@guebbit/vue-toolkit` (`useStructureCrudApi`), `@api` (`listApiKeys`, `createApiKey`, `revokeApiKey`, `ApiKeySortItem`), `@types`, and `queryClient`, `useSessionStore` and `sortTokensOf` from `@/infrastructure`.
- The store is consumed by the module's views (`src/modules/api-keys/views/ApiKeysList.vue` for listing/revoking, `src/modules/api-keys/views/ApiKeyCreate.vue` for minting). `src/modules/api-keys/index.ts` is the module entry point. `src/modules/api-keys/tests/store.spec.ts` and `src/modules/api-keys/tests/api-key-create-view.spec.ts` cover it.

## Notes
- The returned secret must not be persisted anywhere beyond the reveal modal. Scrubbing happens inside the `fetchAny` callback, not in a `.then` on its result, because `fetchAny` widens its return type to `| undefined` for the cached path, which is unreachable here.
- The `false` third argument in `revokeCredential`'s `editRecord` call is load-bearing. The default `create: true` would insert a ghost record containing only `revokedAt` if the id were not cached.
- The mint response has no `status` or `actions`, so those are set locally. The next list read overwrites the row with the server's values.
- Revoke is applied optimistically with a client timestamp (the API returns 204 with no body). Revocation is immediate server-side.
- The store deliberately has no `list`/`get`/`update`/`create`/`remove` from the generic API. Expiry validation is left to the server's 422.
- The mint/scrub design mirrors the `createSubscription` action in `webhooks/store.ts`, as noted in the file's header comment.
