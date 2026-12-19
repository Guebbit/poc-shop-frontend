---
source: src/modules/account/stores/sessions.ts
source_sha256: dadc83c9f535bd15d20af286d6451ee4ec219d52affbb55467af1831bd9a338a
context_sha256: 4e47e30f92741e0f91ebb76443105346e679d429ede17bdf784395a8d7f0eb6b
generated_at: 2026-12-19T11:11:01.136821+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/stores/sessions.ts

## Purpose
Pinia store (`account-sessions`, Composition API form) that holds the visitor's device-session list and exposes actions to load it and to end a single session. The list is a plain `ref` rather than the toolkit's record structure, because a session has no detail page and the list is only read whole.

## Key elements
- **`useAccountSessionsStore`**: the exported store.
- **`sessions`**: `ref<Session[]>`, with one entry per refresh token and the current one flagged.
- **`loading`**: loading flag taken from `useStructureRestApi` (`resourceKey: 'account-sessions'`, shared `queryClient`).
- **`fetchSessions()`**: calls `apiListSessions` through `fetchAny`. It takes a request ticket and writes `sessions` only if the claim is still valid. It resolves with the sessions held.
- **`revokeSession(sessionId, { current? })`**: calls `apiRevokeSession` through `fetchAny`, then reloads the list via `fetchSessions()`. If `current` is true, it skips the reload and resolves with `undefined`.
- **`tickets`**: from `createRequestTickets()`. It keeps reads ordered, so a slow older response never overwrites a newer one.
- **`useResetOnViewerChange`**: on a viewer change, it clears `sessions` and calls `tickets.reset()`, which invalidates reads still in flight for the previous person.

## Relationships
- Used by `ProfileSessions.vue`, the only component that renders the list. The doc comment says the store is scoped to it.
- `ProfilePasswordChange.vue`, `src/modules/account/index.ts` and the specs `sessions.spec.ts` and `confirm-once.spec.ts` are graph neighbors. Their exact interactions are not visible in this file.
- Its own dependencies (`@api`, `@guebbit/vue-toolkit` and the `Session` type) are imported directly in this file.

## Notes
- Revoking the caller's own session (`current: true`) skips the reload. The server has already cleared its cookies, so the list read would return a 401 and hide the sign-out.
- `sessionId` is a handle from `fetchSessions`, never a token value.
- Ending every session at once is not done here. The doc comment assigns that to `logoutEverywhere` in the auth store, which this store does not call.
