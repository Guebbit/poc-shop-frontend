---
source: src/infrastructure/utils/use-reset-on-viewer-change.ts
source_sha256: 25d36df856fff705c12eeaf540b62de01a38ac1367ea5d1ee016c6b872e06e84
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-19T11:06:06.686818+00:00
model: claude-code:claude-sonnet-5-5
---

# src/infrastructure/utils/use-reset-on-viewer-change.ts

## Purpose
A Vue composable that clears a store holding one person's data when the signed-in viewer changes or leaves. Pinia stores last as long as the tab, so without this a cart or wishlist loaded for one visitor could still be in memory, and visible, when the next visitor signs in on the same tab, until a refetch lands. The cases it covers are a logout, a logout in another tab, and a different account taking over.

## Key elements
- `useResetOnViewerChange(reset: () => void): void`: the only export. It gets the session store and watches `session.viewer?.id`. When the id changes and the previous id was not `undefined`, it calls `reset`.

## Relationships
- The dependency graph lists no neighbors for this file.
- Callers pass in their own store's reset function.

## Notes
- The watch source is a getter on the id alone. Updates to other fields of the viewer, such as a refresh of the same person's record, do not trigger a reset.
- The first sign-in (previous id `undefined`) does not trigger a reset, because there was no earlier person.
- A logout (id goes from a value to `undefined`) triggers a reset, as does a change from one id to another.
- It uses Vue's `watch` with default options, so it must be called where a watcher can be registered, such as `setup` or a store setup function. This is standard Vue behavior and is not stated in the file.
