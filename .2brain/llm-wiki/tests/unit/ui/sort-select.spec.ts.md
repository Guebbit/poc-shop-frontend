---
source: tests/unit/ui/sort-select.spec.ts
generated_at: 2026-12-19T12:33:45.953910+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/ui/sort-select.spec.ts

## Purpose
Vitest unit tests for the `SortSelect.vue` molecule. They check that it puts the default order first with a `null` value (not `undefined`), lists the caller's options after it, and passes `v-model` straight through to Vuetify's `VSelect`.

## Key elements
- `mountSelect(modelValue = null)` is a helper that mounts `SortSelect` with the Vuetify plugin. It uses the label `'Sort by'`, the default label `'Newest first'`, and one option, `{ value: '-price', title: 'Price: high to low' }`.
- **Test "offers the default order first…"**: asserts that the inner `VSelect`'s `items` prop equals `[{ value: null, title: 'Newest first' }, { value: '-price', title: 'Price: high to low' }]`.
- **Test "forwards the model…"**: mounts with `'-price'` and asserts that `VSelect`'s `modelValue` prop is `'-price'`. It then emits `update:modelValue` with `null` from the `VSelect` and asserts that the wrapper emits `[[null]]`.

## Relationships
The dependency graph lists no neighbors, so this file has no graph-level interactions. It imports these modules directly:
- `@/ui/molecules/SortSelect.vue`, the component under test.
- `@/ui/vuetify`, the Vuetify plugin instance installed in the mount options.
- `VSelect` from `vuetify/components`, which is used to locate the inner select.
- `mount` from `@vue/test-utils`, plus `describe`, `it` and `expect` from `vitest`.

## Notes
- The tests check the component through `VSelect`'s props and emitted events. They don't check rendered DOM.
- The default option's value must be `null`. The file header says explicitly that it should not be `undefined`.
