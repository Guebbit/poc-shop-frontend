---
source: src/app/forget-viewer-queries.ts
generated_at: 2026-12-19T10:58:56.592741+00:00
model: claude-code:claude-sonnet-5-5
---

# src/app/forget-viewer-queries.ts

## Purpose
Prevents one person's cached data from being served to the next person. Toolkit query keys carry no viewer and `staleTime` is an hour, so without this a list one person read would be served to the next with no request. When the signed-in viewer leaves or is replaced, this module empties the shared TanStack query cache and the held `ETag`s, then re-reads the pages still on screen.

## Key elements
- `forgetQueriesOnViewerChange(router)`: the only export. Call it once to start watching the session store's `viewer?.id`. It takes `Pick<Router, 'currentRoute'>` and registers two Vue watchers.
  - **Sync watcher** (`flush: 'sync'`): runs inside the change itself, so the cache is emptied before any store, badge or page reacts. It clears the held `ETag`s, then walks every query in the shared cache:
    - A query with observers is emptied in place with `query.reset()`, so its observers stay alive.
    - A running `fetchAny` call is removed only after it settles (`dropWhenSettled`).
    - Every other query is removed from the cache.
  - **Post-flush watcher** (`flush: 'post'`): refetches the pages still on screen. It does this only if `canAccess` allows the new visitor on the current route. It then calls `refetchQueries` with `type: 'active'` and a predicate that matches queries with no data and an `idle` fetch status.
- `isRunningCall(query)` (internal): true when `queryKey[1] === 'any'` and `fetchStatus !== 'idle'`. This marks an unsettled `fetchAny` call: a write, a throwaway read, or the request whose 401 ended the session.
- `dropWhenSettled(query)` (internal): removes the query from the cache once `query.promise` settles, whether it resolves or rejects.

## Relationships
- Depends on the route-access check `canAccess` (from `@/kernel/route-access.ts`) to decide whether the new visitor may be on the current route before refetching. `tests/unit/kernel/route-access.spec.ts` is the neighbor test file for that module.
- `src/modules/account/tests/oauth-callback-view.spec.ts` is a graph neighbor of this file. The file content shows no direct interaction with it.

## Notes
- Both watchers ignore the first sign-in (`previous === undefined`) and refreshes of the same person, because the getter source fires on the id alone.
- Running `fetchAny` calls are not cancelled. Cancelling one would make its caller's promise resolve with nothing, so the entry is dropped after it settles instead.
- `isRunningCall` depends on the toolkit key layout `[resource, 'any', …]`. A keyed write has a `gcTime` above 0, so `gcTime` alone would miss it.
- Not covered here: a store's own refs (`useResetOnViewerChange`) and a page's own values (the layout remounts the page).
- Further background is in `docs/understand/security.md#when-the-person-changes`.
