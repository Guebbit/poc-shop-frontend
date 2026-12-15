---
source: src/ui/molecules/PageSizeSelect.vue
source_sha256: 3f435515f35d6b9cebe67ef71179de9fb38f930be6502e265bbfd74651c4db78
context_sha256: 9598f032eb440691dd410655ef8baac7e12448988d1109418d0269bce41ee842
generated_at: 2026-12-14T13:29:26.090560+00:00
model: claude-code:claude-sonnet-5-5
---

# src/ui/molecules/PageSizeSelect.vue

## Purpose
A reusable page-size picker for paginated lists. It wraps a `v-select` over a small set of row counts and binds directly to a search composable's `pageSize` ref. This replaces the same markup that every paginated list used to repeat.

## Key elements
- **Props**
  - `label?: string`: an already-translated label. If omitted, it falls back to `t('generic.page-size')`.
  - `sizes?: number[]`: the row counts to offer. Defaults to `DEFAULT_PAGE_SIZES`.
- **`modelValue`**: a required `defineModel<number | undefined>`. It is `undefined`-able because some callers' filter types make `pageSize` optional, although every current caller initialises it.
- **Template**: a `v-select` that maps `sizes` to `{ value, label: String(value) }` items. It uses `item-title="label"` and `item-value="value"`, sets `hide-details`, and carries `data-test="page-size"`.
- **`useI18n`**: supplies `t` for the default label.

## Relationships
- Imports `DEFAULT_PAGE_SIZES` from `src/ui/molecules/page-size-options.ts` to use as the default for the `sizes` prop.
- Depends on `vue-i18n` for the default label, and on Vuetify's `v-select` for rendering.

## Notes
- Pass `label` only when it should differ from the shared "Page size" string. It must already be translated, because the component does not translate it.
- The `data-test="page-size"` hook is fixed, so tests can target it in any list that uses this component.
