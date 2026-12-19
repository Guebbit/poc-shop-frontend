---
source: tests/unit/ui/sort-select.spec.ts
<<<<<<< HEAD
generated_at: 2026-12-14T15:11:33.084472+00:00
=======
source_sha256: f7381d57640e74890f622200f94fc3a94ac8f646fe4c155c7658ab764de13421
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-19T06:48:15.644896+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# tests/unit/ui/sort-select.spec.ts

## Purpose
<<<<<<< HEAD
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
=======
Vitest unit tests for the `SortSelect.vue` molecule (`src/ui/molecules/SortSelect.vue`). They check that the component puts the default order first (with a `null` value, not `undefined`), followed by the caller's options. They also check that it works as a plain `v-model` wrapper around Vuetify's `VSelect`.

## Key elements
- `mountSelect(modelValue = null)`: test helper. It mounts `SortSelect` with the label `'Sort by'`, the default label `'Newest first'`, one option (`{ value: '-price', title: 'Price: high to low' }`) and the given `modelValue`. It installs the shared Vuetify plugin.
- Test "offers the default order first…": finds the inner `VSelect` and asserts its `items` prop equals `[{ value: null, title: 'Newest first' }, { value: '-price', title: 'Price: high to low' }]`.
- Test "forwards the model to the select, and its change back out": mounts with `'-price'` and asserts `VSelect`'s `modelValue` prop is `'-price'`. It then emits `update:modelValue` with `null` from the `VSelect` and asserts that the wrapper emits `update:modelValue` with `[[null]]`.

## Relationships
- This file has no dependency-graph neighbors.
- It imports the component under test, `SortSelect`, and the Vuetify instance, which it installs as a global plugin when mounting.
- It imports `VSelect` from `vuetify/components` to locate the inner select and read its props.
- It uses `mount` from `@vue/test-utils` and `describe`/`it`/`expect` from `vitest`.

## Notes
- The default item's value must be `null`. The test uses `toEqual` against `null`, so `undefined` would not match.
- The tests assert on `VSelect` props and emitted events rather than rendered DOM.
>>>>>>> core
