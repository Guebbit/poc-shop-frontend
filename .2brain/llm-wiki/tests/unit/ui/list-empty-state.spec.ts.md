---
source: tests/unit/ui/list-empty-state.spec.ts
source_sha256: d4320cc5e635b60cbeae3be75ce5b221eeff24ea2cf3c019c40b33ff119c6f69
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-19T12:33:18.763930+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/ui/list-empty-state.spec.ts

## Purpose
Vitest unit spec for `ListEmptyState.vue`, the shared "no rows" state component. It pins the component's icon styling, the optional `actions` slot, and the forwarding of extra attributes to the Vuetify root element.

## Key elements
- `mountState(slots?)`: helper that mounts `ListEmptyState` with `title: 'Nothing here'`, the `Inbox` icon from `lucide-vue-next`, and a `data-test="empty"` attribute. It accepts optional string slots and installs the Vuetify plugin.
- `describe('ListEmptyState')` has three tests:
  - **Title and icon**: the text contains the title. The rendered `svg` has the `text-secondary` class and `aria-hidden="true"`, so it is decorative.
  - **Actions slot**: a `[data-test=go]` button is absent without the slot and present when an `actions` slot supplies it.
  - **Attribute passthrough**: `data-test` set on the mount appears on the root element.

## Relationships
- The dependency graph lists no neighbors for this file.
- Imports the component under test, the Vuetify plugin, and the `Inbox` icon from `lucide-vue-next`, but none of these are recorded as graph neighbors.

## Notes
- The spec finds the icon with `wrapper.get('svg')`, so it assumes the icon renders as a single SVG element.
- The attribute test checks the wrapper's root, so it also relies on the component not setting `inheritAttrs: false` in a way that blocks forwarding.
