---
source: tests/unit/kernel/slots.spec.ts
source_sha256: f4f9a6bc91024e57b2c920fb9314ca238387508aa6b84b5c29da1897f6485334
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T14:54:37.891409+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/kernel/slots.spec.ts

## Purpose
Vitest unit tests for the slot mechanism in `@/kernel/slots` and `collectModuleSlots` in `@/kernel/registry`. Slots let one module contribute components to a place another module owns, so the owner can render them without importing the contributor.

## Key elements
- `Alpha` / `Beta`: tiny template components rendering `<i>alpha</i>` and `<i>beta</i>`, used as slot contents.
- `contributor(name, slots?)`: builds an `AppModule` with empty `routes` and the given slots.
- `mountOwner(provided?)`: mounts a host component that calls `useSlot('app-bar')` and renders each returned component. If `provided` is given, it is provided under `SLOTS_KEY`. If omitted, nothing is provided.
- `describe('collectModuleSlots')`:
  - Merges every module's contributions per slot, in module order. A module with no slots is skipped.
  - Returns `{}` when no module contributes.
- `describe('useSlot')`:
  - Renders the provided components in order (`alphabeta`).
  - Renders nothing when nothing is provided at all.
  - Renders nothing for a slot that no module contributed to (provided `{}`).
  - Renders a second, shell-owned slot (`app-banners`) in contribution order (`betaalpha`).

## Relationships
- Imports `collectModuleSlots` and the `AppModule` type from `@/kernel/registry`.
- Imports `SLOTS_KEY`, `useSlot` and the `Slots` type from `@/kernel/slots`.
- Uses `@vue/test-utils` `mount` and Vue's `defineComponent`/`h`.
- The tests provide `SLOTS_KEY` directly to simulate the composition root, so `collectModuleSlots` and `useSlot` are tested separately rather than end to end.

## Notes
- `SLOTS_KEY` is cast `as symbol` when used as a computed provide key.
- Absence is not an error: `useSlot` yields an empty result whether nothing is provided or the slot name is missing.
