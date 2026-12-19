---
source: src/modules/account/stores/sessions.ts
source_sha256: dadc83c9f535bd15d20af286d6451ee4ec219d52affbb55467af1831bd9a338a
context_sha256: 4e47e30f92741e0f91ebb76443105346e679d429ede17bdf784395a8d7f0eb6b
<<<<<<< HEAD
generated_at: 2026-12-14T10:17:33.961058+00:00
=======
generated_at: 2026-12-19T06:13:19.168149+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/stores/sessions.ts

## Purpose
<<<<<<< HEAD
Pinia store (`account-sessions`, Composition API form) holding the visitor's device-session list: who else is signed in, plus a one-at-a-time "end this session" action. The list is a plain `ref` rather than the toolkit's record structure, since sessions have no detail page and are only read whole.

## Key elements
- **`useAccountSessionsStore`**: the exported store, built on `useStructureRestApi<Session, string>` (resource key `account-sessions`, shared `queryClient`).
- **`sessions`**: `ref<Session[]>`, one entry per refresh token, the current one flagged.
- **`loading`**: loading flag taken from the toolkit's REST slice.
- **`fetchSessions()`**: calls `apiListSessions()` through `fetchAny`. It takes a request ticket and writes `sessions` only if the ticket is still valid. Resolves with the held sessions.
- **`revokeSession(sessionId, { current? })`**: calls `apiRevokeSession(sessionId)`, then reloads via `fetchSessions()`. If `current` is true, it skips the reload and resolves with `undefined`.
- **Viewer-change reset**: `useResetOnViewerChange` clears `sessions` and calls `tickets.reset()`.

## Relationships
- **`src/modules/account/components/ProfileSessions.vue`**: the only component this store is scoped to. It renders the list and offers the per-session end button.
- **`src/modules/account/components/ProfilePasswordChange.vue`**, **`src/modules/account/index.ts`**, **`src/modules/account/tests/sessions.spec.ts`**, **`src/modules/account/tests/confirm-once.spec.ts`**: graph neighbors, but the file shows no direct interaction with them. The specs presumably cover this store.
- Also imports `@api` (`listSessions`, `revokeSession`) and `@guebbit/vue-toolkit`.

## Notes
- **Stale responses**: `createRequestTickets` stops a slow older read from overwriting a newer one. A viewer change invalidates any reads still in flight for the previous person.
- **Revoking your own session**: the reload is skipped because the server has already cleared the cookies. The list read would return a 401 and hide the sign-out the caller is about to see.
- **`sessionId`**: a handle returned by `fetchSessions`, never a token value.
- Ending *every* session is a separate `logoutEverywhere` action in the auth store, which this store deliberately does not call.
=======
Pinia store (Composition API) holding the visitor's device-session list: who else is signed in, plus a one-at-a-time "end this session" action. It wraps `useStructureRestApi` for loading state and request wrapping, but keeps the sessions in a plain `ref`. A session has no detail page and the list is only read whole.

## Key elements
- `useAccountSessionsStore` — the store, with id `'account-sessions'`. It exposes `sessions`, `loading`, `fetchSessions` and `revokeSession`.
- `sessions` — `ref<Session[]>`, one entry per refresh token, with the current one flagged.
- `loading` — the loading flag from `useStructureRestApi`, configured with `resourceKey: 'account-sessions'` and the shared `queryClient`.
- `fetchSessions()` — runs `apiListSessions` through `fetchAny`. It takes a request ticket, and only writes `sessions` if the ticket is still valid when the answer arrives. It resolves with the sessions held.
- `revokeSession(sessionId, { current? })` — calls `apiRevokeSession`, then reloads the list via `fetchSessions()`. If `current` is true, it skips the reload and resolves with `undefined`.
- Viewer-change reset — `useResetOnViewerChange` clears `sessions` and resets the tickets.

## Relationships
- `src/modules/account/components/ProfileSessions.vue` is the only component this store is scoped to. It renders the list and drives revocation.
- `src/modules/account/components/ProfilePasswordChange.vue` is a graph neighbor, but nothing in this file ties the store to it.
- `src/modules/account/index.ts` is the module entry. It is a neighbor in the dependency graph.
- `src/modules/account/tests/sessions.spec.ts` and `src/modules/account/tests/confirm-once.spec.ts` are neighbor specs for this store and its related flows.
- Infrastructure it uses:
  - `queryClient`
  - `createRequestTickets`
  - `useResetOnViewerChange`
  - the `@api` calls `listSessions` and `revokeSession`
- Ending every session at once is `logoutEverywhere` in the auth store. This store deliberately doesn't call it.

## Notes
- Revoking the caller's own session (`current: true`) skips the reload. The server has already cleared its cookies, so the list read would return a 401 and hide the sign-out the caller is about to see.
- Request tickets keep ordering safe. A slow older response never overwrites a newer one, and a viewer change invalidates reads still in flight for the previous person.
- `sessionId` is a handle returned by `fetchSessions`, never a token value.
>>>>>>> core
