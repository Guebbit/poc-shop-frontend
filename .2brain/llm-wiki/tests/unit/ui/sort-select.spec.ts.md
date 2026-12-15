---
source: tests/unit/ui/sort-select.spec.ts
generated_at: 2026-12-14T15:11:33.084472+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/ui/sort-select.spec.ts

## Purpose
Vitest unit tests for the `SortSelect.vue` molecule. They check that the component puts the default order first with a `null` value, followed by the caller's options, and that it passes `v-model` straight through to Vuetify's `VSelect`.

## Key elements
- `mountSelect(modelValue = null)`: helper that mounts `SortSelect` with the Vuetify plugin from `@/ui/vuetify`. It uses label `'Sort by'`, default label `'Newest first'`, one option (`-price` / "Price: high to low"), and the given model value.
- Test "offers the default order first…": finds the inner `VSelect` and asserts its `items` prop equals `[{ value: null, title: 'Newest first' }, { value: '-price', title: 'Price: high to low' }]`.
- Test "forwards the model…": mounts with `'-price'` and asserts `VSelect`'s `modelValue` prop is `'-price'`. It then emits `update:modelValue` with `null` from the `VSelect` and asserts the wrapper re-emits `[[null]]`.

## Relationships
No graph neighbors are listed. From its imports, the file depends on:
- `SortSelect.vue`, imported via the `@/ui/molecules/SortSelect.vue` alias, the component under test.
- `@/ui/vuetify`, the Vuetify plugin instance installed in the mount.
- `VSelect` from `vuetify/components`, used to locate the inner select.
- `@vue/test-utils` and `vitest`.

## Notes
- The default option's value is `null`, not `undefined`. The header comment calls this out explicitly.
- The tests inspect `VSelect` props and emitted events rather than rendered DOM, so they don't open the dropdown.
