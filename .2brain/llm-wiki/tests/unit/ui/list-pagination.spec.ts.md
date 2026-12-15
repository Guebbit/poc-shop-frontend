---
source: tests/unit/ui/list-pagination.spec.ts
source_sha256: c9d6e78649a28b98e53aee1c3908d60ae6ef0f3af58db5fa15a5c57d261524bd
context_sha256: b5a646282845c91c8a6fd5aca21e1755b508a8135fd65614a472e8f61ffceac7
generated_at: 2026-12-14T15:10:22.901895+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/ui/list-pagination.spec.ts

## Purpose
Vitest unit spec for `ListPagination.vue`, a thin wrapper over Vuetify's `v-pagination`. The component's main logic is a `v-if="length > 1"` guard, so the spec focuses on boundary cases (0, 1, 2 pages) and also covers the v-model, the aria label, the focus fallback and the test hook.

## Key elements
- `mountPager(props)`: mounts `ListPagination` with the Vuetify plugin and the given props.
- `mountAttached(props)`: same, but uses `attachTo: document.body`. The focus tests need this because `document.activeElement` only points inside an attached tree.
- `isRendered(wrapper)`: checks whether `.v-pagination` exists.
- **Render boundary** tests:
  - Nothing renders for `length` 0, 1, omitted (the default is 0) or -1.
  - The pager renders for 2 and for 50.
- **Model** tests:
  - The active page defaults to 1.
  - It reflects `modelValue`.
  - Clicking a page button emits `update:modelValue` with the new page (button index 1 gives 2).
  - With `length: 500`, at most 9 `.v-pagination__item` elements render (the component uses `total-visible="7"`).
- **Name** test: the `ariaLabel` prop is forwarded to the `nav` element's `aria-label`.
- **Focus fallback** tests:
  - A focused page button inside the pager loses its element when `length` drops from 2 to 1. Focus then moves to `<main>` by default.
  - If a `focusFallback` selector is passed, focus moves to that element instead. Both tests use `vi.waitFor` to wait for the move.
- **Test hook** test: `data-test="pagination"` is the default, and the `testId` prop overrides it.

## Relationships
- Imports `nextRenderTick` from `tests/support/unit/mounted-vm.ts`, used to wait for the render to settle after mounting.

## Notes
- The tests assume Vuetify's markup: `.v-pagination__item`, `.v-pagination__item--is-active`, and the first item button being the "previous" arrow.
- The focus tests overwrite `document.body.innerHTML` to supply the fallback target. The wrappers they mount are never unmounted.
- The negative-length test documents guard behavior for a nonsense value. The spec says it is not reachable through the API.
