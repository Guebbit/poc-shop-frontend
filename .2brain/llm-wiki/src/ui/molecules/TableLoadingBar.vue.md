---
source: src/ui/molecules/TableLoadingBar.vue
source_sha256: bb93b06853ae602c8582df700289b10864bab723efed1c94ac5190f458802ca3
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T13:29:52.984774+00:00
model: claude-code:claude-sonnet-5-5
---

# src/ui/molecules/TableLoadingBar.vue

## Purpose
A loading bar for a `v-data-table`, meant to be passed through its `#loader` slot. It replaces Vuetify's built-in loading bar, whose `role="progressbar"` has no accessible name (a `serious` axe violation). The replacement carries a translated `aria-label`.

## Key elements
- **`<script setup lang="ts">`**: calls `useI18n()` from `vue-i18n` and takes `t`. It has no props, emits or other logic.
- **Template**: a single `v-progress-linear` with these settings:
  - `absolute`
  - `indeterminate`
  - `height="2"`
  - `color="primary"`
  - `:aria-label="t('generic.loading-state')"`

## Relationships
The dependency graph lists no neighbors. The file's only dependencies are:
- `vue-i18n`, for the translation function.
- Vuetify's `v-progress-linear`, which is used in the template without an import.

Every `v-data-table` in the app is expected to use this component in its `#loader` slot.

## Notes
- The label can't be fixed globally with Vuetify component `defaults`. Defaults only apply to declared props, and `aria-label` is not a prop of `v-progress-linear`. The `loader` slot is the supported way to override the internal bar.
- The component exists so the `aria-label` isn't dropped when slot markup is copied between tables. It also gives the accessibility suite a single place to fail.
- The label text comes from the i18n key `generic.loading-state`, so that key must exist in the translations.
