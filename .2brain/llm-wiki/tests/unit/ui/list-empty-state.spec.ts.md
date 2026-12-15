---
source: tests/unit/ui/list-empty-state.spec.ts
source_sha256: d4320cc5e635b60cbeae3be75ce5b221eeff24ea2cf3c019c40b33ff119c6f69
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T15:10:11.790629+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/ui/list-empty-state.spec.ts

## Purpose
Vitest unit spec for `ListEmptyState.vue`, the shared "no rows" state component. It pins the component's icon styling, its optional actions slot, and the pass-through of extra attributes to the Vuetify root element.

## Key elements
- `mountState(slots?)`: test helper that mounts `ListEmptyState` with `title: 'Nothing here'`, `icon: Inbox` (from `lucide-vue-next`), a `data-test="empty"` attribute, optional slots, and the Vuetify plugin installed globally.
- Test "shows the title and a decorative secondary icon": checks the title text is rendered, and that the `svg` has the `text-secondary` class and `aria-hidden="true"`.
- Test "renders the actions slot only when given": checks that a `[data-test=go]` button is absent by default and present when an `actions` slot is passed.
- Test "lets other attributes reach the root": checks that `data-test` on the mounted component appears on the root element.

## Relationships
- It has no graph neighbors; it is a standalone spec.
- It imports the component under test, the shared Vuetify instance, and `Inbox` from `lucide-vue-next`, but none of these are tracked as dependency-graph neighbors.

## Notes
- The `actions` slot is passed as an HTML string, so it is compiled as a template by `@vue/test-utils`.
- The attribute test relies on the root element receiving fallthrough attrs. The file's header comment describes this as reaching the "Vuetify root".
