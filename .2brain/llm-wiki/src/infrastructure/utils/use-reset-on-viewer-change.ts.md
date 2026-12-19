---
source: src/infrastructure/utils/use-reset-on-viewer-change.ts
<<<<<<< HEAD
source_sha256: 25d36df856fff705c12eeaf540b62de01a38ac1367ea5d1ee016c6b872e06e84
context_sha256: 1f816523da571c70239ef3d4ac2e8610e9de3cbb286f1e38a5817c2f13639003
generated_at: 2026-12-14T10:05:02.260016+00:00
=======
generated_at: 2026-12-19T06:10:32.083144+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# src/infrastructure/utils/use-reset-on-viewer-change.ts

## Purpose
<<<<<<< HEAD
A Vue composable that keeps a Pinia store holding one person's data (e.g. a cart or wishlist) from outliving that person's session. Pinia stores last as long as the tab, so without a reset, the previous visitor's data would show through for the next signed-in person until a refetch lands. The hook calls the store's own reset when the viewer changes or leaves.

## Key elements
- `useResetOnViewerChange(reset: () => void): void`: the only export. It gets the session store and sets up a Vue `watch` on `session.viewer?.id`. The callback `reset` should empty the store's per-person state.
  - It fires only when the id changes and there was a previous id (`previous !== undefined`).
  - Cases that trigger it: logout, logout in another tab (which clears the viewer the same way), and a different account taking over.
  - Cases that do not trigger it: the first sign-in (no previous id) and a refresh of the same person's record (same id).

## Relationships
- `src/infrastructure/session.ts`: provides `useSessionStore`. This hook reads the store's `viewer` and watches its `id`. It does not write to the session.

## Notes
- The watch source is a getter on the id alone, so changes to other viewer fields do not trigger a reset.
- It must be called in a context where `useSessionStore()` and `watch` work, such as a store setup function or component setup.
- The `watch` is not immediate, so it never runs on initial registration.
=======
A Vue composable that clears a Pinia store holding one person's data (for example a cart or wishlist) when the signed-in viewer changes or leaves. Pinia stores last as long as the tab, so without this the previous visitor's data would still be shown to the next person until a refetch completes.

## Key elements
- `useResetOnViewerChange(reset: () => void): void` is the only export. It gets the session store with `useSessionStore()` and sets up a Vue `watch` on `session.viewer?.id`. The `reset` callback is supplied by the calling store and should empty its per-person state.

## Relationships
- The dependency graph lists no neighbors for this file.
- It reads `viewer?.id` from the session store, which it gets through `useSessionStore` imported from `@/infrastructure/session.ts`.

## Notes
- The watch source is a getter on the id alone. A refresh of the same person's record with the same id doesn't fire it.
- `reset` runs only when the previous id was not `undefined`. The first sign-in (no previous viewer) does nothing.
- `reset` runs when the id changes from one defined value to another (a different account) or from a defined value to `undefined` (logout). A logout in another tab triggers it too, because that clears the viewer the same way.
- The hook calls `watch` directly and registers no cleanup of its own. It should be called where a normal Vue `watch` setup is valid, such as a store's setup function.
>>>>>>> core
