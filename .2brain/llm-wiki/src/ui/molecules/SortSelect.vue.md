---
source: src/ui/molecules/SortSelect.vue
source_sha256: c3b7c2c817d73b068f038ab967620d603bedb248611169a8ff46c7db640e8e43
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T13:29:37.965204+00:00
model: claude-code:claude-sonnet-5-5
---

# src/ui/molecules/SortSelect.vue

## Purpose
A "Sort by" picker for lists shown as cards rather than tables. It wraps a `v-select` over a small set of server sort tokens (such as `-price` or `title`) and puts an entry for the default order first. It does no i18n of its own, so callers pass translated labels. Tables sort from their column headers instead.

## Key elements
- **Props** (`defineProps`):
  - `label`: the translated label for the select.
  - `defaultLabel`: the translated name of the default order, offered as the first entry.
  - `options`: an array of `{ value: string; title: string }`. `value` is the API sort token and `title` is its wording.
- **`modelValue`** (`defineModel<string | null>`, default `null`): the chosen sort token, or `null` for the default order.
- **`items`** (computed): `[{ value: null, title: defaultLabel }, ...options]`.
- **Template**: a `v-select` bound to `modelValue`, with `item-title="title"` and `item-value="value"`. It has `hide-details` and `data-test="sort-select"`.

## Relationships
The graph lists no neighbors. The file imports only `computed` from `vue` and renders Vuetify's `v-select`. Parents use it through `v-model` and pass in the labels and options.

## Notes
- The default order is represented by `null`, not `undefined`, because Vuetify treats an `undefined` item value as "use the title".
- The component does not translate or validate anything. Callers must pass translated strings and valid API sort tokens.
- The default entry is always prepended to `options`, so callers should not include their own default entry.
