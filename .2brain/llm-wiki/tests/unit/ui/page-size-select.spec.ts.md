---
source: tests/unit/ui/page-size-select.spec.ts
source_sha256: cf1762082e74857d370a080530134c6fbd117dbb91e6442207e2a7bc39f3cdfe
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T15:10:52.238377+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/ui/page-size-select.spec.ts

## Purpose
Unit tests for `PageSizeSelect.vue`, a `v-select` wrapper over row counts used by paginated lists. The tests cover the component's own logic: the default 10/25/50 option set (overridable by callers), mapping sizes into `{ value, label }` items, the label, the test hook, and `v-model` forwarding to Vuetify's `VSelect`.

## Key elements
- `mountSelect(props?)`: helper that mounts `PageSizeSelect` with `modelValue: 10` by default, plus any overriding props. It installs the `vuetify` and `i18n` plugins.
- `beforeAll(() => loadLocale('en'))`: loads the English locale so the default label text is deterministic.
- **The offered sizes**
  - With no `sizes` prop, the `VSelect` `items` prop equals `DEFAULT_PAGE_SIZES` mapped to `{ value, label: String(value) }`.
  - A caller-given `sizes` (e.g. `[20, 50, 100]`) replaces the default set.
- **The label**
  - The default text contains "Page size" (the shared label).
  - A passed `label` (e.g. `'Dimensione pagina'`) is rendered instead.
- **The test hook**: the underlying `VSelect` carries `data-test="page-size"` without the caller supplying it.
- **The model**
  - `modelValue` is forwarded to the `VSelect` `modelValue` prop.
  - When the `VSelect` emits `update:modelValue`, the wrapper re-emits the value unmodified (`[[25]]`).

## Relationships
This file has no graph neighbors; it is a standalone spec. It relies on the `vuetify` plugin instance, the `i18n` plugin with `loadLocale`, and `VSelect` from `vuetify/components` (used to locate the inner component) only as test setup.

## Notes
- Tests assert on the mounted `VSelect`'s `items` and `modelValue` props and emit rather than opening the dropdown. Vuetify's overlay teleports to `document.body`, as `v-dialog` does (compare `reauth-dialog.spec.ts` under `src/modules/<name>/tests/`). The tests target this component's mapping, not Vuetify's menu.
- The emit test calls `vm.$emit` on the inner `VSelect` rather than simulating a user selection.
