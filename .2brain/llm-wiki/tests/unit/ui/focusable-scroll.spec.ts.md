---
source: tests/unit/ui/focusable-scroll.spec.ts
source_sha256: 25893706b3f46f7ac6add13c29b5dafcc8fea693335eab0888a26342be1fd0f0
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T15:09:00.205934+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/ui/focusable-scroll.spec.ts

## Purpose
Vitest unit tests for the `v-focusable-scroll` directive, applied to a real Vuetify `v-table`. They pin the behavior axe's `scrollable-region-focusable` rule needs: the inner scroller (not the outer `.v-table`) must be keyboard-focusable and, when given a name, exposed as a named region.

## Key elements
- `mountTable(name?)`: helper that mounts an inline component using `<v-table v-focusable-scroll="label">` with a single-cell `tbody`. The directive value is passed as a `label` prop, and the Vuetify plugin is installed globally.
- Test "makes the scroller focusable and names it as a region": `.v-table__wrapper` gets `tabindex="0"`, `role="region"` and `aria-label="Revenue"`.
- Test "leaves the outer table alone": `.v-table` has no `tabindex`.
- Test "still makes it focusable, without a role, when given no name": with no name, the wrapper has `tabindex="0"` and no `role`.
- Test "follows a name that changes": after `setProps({ label: 'Sales' })`, the wrapper's `aria-label` becomes `Sales`.

## Relationships
- Imports `vFocusableScroll` from `@/ui/directives/focusable-scroll`, the directive under test.
- Imports the `vuetify` instance from `@/ui/vuetify` and installs it as a plugin.
- Uses `VTable` from `vuetify/components`, `mount` from `@vue/test-utils`, and `describe`/`it`/`expect` from `vitest`.

## Notes
- The tests target `.v-table__wrapper`, Vuetify's inner scroll container, so they depend on that class name in Vuetify's markup.
- The tests check the `aria-label` update after a prop change, but not whether `role` appears or disappears when the name changes.
