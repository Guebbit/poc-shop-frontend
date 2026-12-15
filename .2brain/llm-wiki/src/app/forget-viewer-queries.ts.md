---
source: src/app/forget-viewer-queries.ts
generated_at: 2026-12-14T09:51:59.132511+00:00
model: claude-code:claude-sonnet-5-5
---

# src/app/forget-viewer-queries.ts

## Purpose
Makes sure the next signed-in person never sees what the previous one read. Toolkit query keys carry no viewer and `staleTime` is an hour, so without this a cached list would be served to the next person with no request. When the signed-in person leaves or is replaced, this file clears the shared query cache and every held `ETag`, then refetches what the current page needs. It is the single place where this happens for every module, so a CRUD module needs no code of its own.

## Key elements
- **`forgetQueriesOnViewerChange(router)`** (exported): starts two Vue watchers on `session.viewer?.id`. It takes `Pick<Router, 'currentRoute'>` and only reads `currentRoute`.
  - **Sync watcher** (`flush: 'sync'`): runs inside the change itself.
    - Calls `clearEtags()`.
    - Then walks every query in the cache. A query with observers is emptied in place with `query.reset()`. A running `fetchAny` call is handed to `dropWhenSettled`. Any other query is removed.
  - **Post-flush watcher** (`flush: 'post'`): runs once rules and badges have settled.
    - Skips the refetch if `canAccess(router.currentRoute.value.meta, { isAuth, can })` is false, since the read would only be a 401.
    - Otherwise runs `refetchQueries` on active queries that have `data === undefined` and are idle.
- **`isRunningCall(query)`** (internal): true when `queryKey[1] === 'any'` and `fetchStatus !== 'idle'`. This marks a `fetchAny` call (a write, a throwaway read, or the request whose 401 ended the session) that has not settled.
- **`dropWhenSettled(query)`** (internal): removes the query from the cache once `query.promise` settles, whether it resolves or rejects.

## Relationships
- `src/infrastructure/http/etag.ts`: provides `clearEtags()`, called so the next person does not send the previous person's record versions.
- `src/infrastructure/session.ts`: provides `useSessionStore()`. The watchers read `viewer?.id`, `isAuth` and `can`.
- `tests/unit/kernel/route-access.spec.ts`: a graph neighbor, likely a test of the route-access rules behind `canAccess`. The file content shows no direct interaction.
- `src/modules/account/tests/oauth-callback-view.spec.ts`: a graph neighbor. The file content shows no direct interaction.

## Notes
- The file also imports the shared `queryClient` (from `@/infrastructure/query-client.ts`) whose cache it clears and refetches, and `canAccess` (from `@/kernel/route-access.ts`), which decides whether to refetch.
- Nothing happens on the first sign-in (`previous === undefined`) or when the same person is refreshed. The getter source makes the watchers fire on the id alone.
- Running `fetchAny` calls are deliberately not cancelled. Cancelling would make the caller's promise resolve with nothing. The entry is removed after it settles instead.
- The `fetchAny` detection depends on the toolkit's key layout (`[resource, 'any', …]`). `gcTime` alone would miss a keyed write, because its `gcTime` is above 0.
- Watched queries are reset rather than removed because a removed query's observers would never hear of it.
- It does not own stores' own refs (`useResetOnViewerChange`) or a page's own values (the layout remounts the page).
- More background: `docs/understand/security.md#when-the-person-changes`.
