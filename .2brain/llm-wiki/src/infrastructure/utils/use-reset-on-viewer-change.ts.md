---
source: src/infrastructure/utils/use-reset-on-viewer-change.ts
source_sha256: 25d36df856fff705c12eeaf540b62de01a38ac1367ea5d1ee016c6b872e06e84
context_sha256: 1f816523da571c70239ef3d4ac2e8610e9de3cbb286f1e38a5817c2f13639003
generated_at: 2026-12-14T10:05:02.260016+00:00
model: claude-code:claude-sonnet-5-5
---

# src/infrastructure/utils/use-reset-on-viewer-change.ts

## Purpose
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
