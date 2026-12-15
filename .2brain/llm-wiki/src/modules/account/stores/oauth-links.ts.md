---
source: src/modules/account/stores/oauth-links.ts
source_sha256: eb4d6983fa6cc40ceac1283937a633544bc52c34bf7458a5d42cd97308441c92
context_sha256: d2fc6ba1b808e66b03784c1c2894de9b9c81be52e95a3660ab0dd8a37e64b725
generated_at: 2026-12-14T10:16:33.596375+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/stores/oauth-links.ts

## Purpose
Pinia store (Composition API) for the signed-in visitor's connected sign-in providers (OAuth links): loading the list, and disconnecting one. It also exports a helper to start connecting a new provider. Links are held as a plain `ref` array rather than the toolkit's record structure, since a link has no detail page and is only read whole. It is distinct from `oauth-providers.ts`, which holds the deployment's public provider list.

## Key elements
- `startProviderLink(provider, options?)`: standalone function, not part of the store. Calls `apiStartOAuthLink` with optional `continue` (same-origin landing path) and `locale`, and resolves with the provider's consent URL. Throws an `Error` if the server returns no `authorizeUrl`. Nothing is stored. The caller navigates the browser to the URL, and the account is linked only after the callback.
- `useAccountOAuthLinksStore` (store id `account-oauth-links`): returns `links`, `loading`, `fetchLinks`, `unlinkProvider`.
  - `links`: `ref<OAuthLink[]>` of linked providers with connection time. It never carries a provider's own id.
  - `loading` and `fetchAny`: come from `useStructureRestApi` (resource key `account-oauth-links`, shared `queryClient`). Every action goes through `fetchAny`.
  - `fetchLinks()`: reads the list via `apiListOAuthLinks` and applies it.
  - `unlinkProvider(provider)`: calls `apiUnlinkOAuthProvider`. The answer is the remaining links, which replace the list with no second read. It then force-refreshes the profile with `fetchProfile(true)` and resolves with the remaining links.
  - `applyLinks(data, claim)`: internal. Writes `data.links` only if the request claim is still valid, and returns the links held.

## Relationships
- `src/modules/account/components/ProfileConnectedAccounts.vue`: the store is scoped to this component, which uses it for the list and for unlinking. It also re-reads the list after the connect callback.
- `src/modules/account/stores/profile.ts`: `unlinkProvider` calls `useAccountProfileStore().fetchProfile(true)`. Unlinking changes the user record and drops the cached ETag for `/account`, so the profile must be re-read.
- `src/modules/account/index.ts`: module entry point in the dependency graph. The file does not show how it is used there.
- `src/modules/account/tests/oauth-links-store.spec.ts`: the store's test spec.
- Other imports (not graph neighbors): `createRequestTickets`, `useResetOnViewerChange` and `queryClient` from `@/infrastructure`, the API calls from `@api`, and the `OAuthLink` type from `@types`.

## Notes
- Write ordering: each fetch or unlink takes a ticket (`tickets.take()`). A slower, older answer does not overwrite a newer one.
- Viewer change: `useResetOnViewerChange` clears `links` and calls `tickets.reset()`. This drops answers still in flight for the previous person.
- Stale sessions: both connecting and unlinking require a fresh session. The shared step-up prompt handles a stale one, so this store has no handling for it.
- `startProviderLink` is exported separately from the store because it holds no state.
