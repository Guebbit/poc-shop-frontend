---
source: tests/unit/ui/lucide-icon-set.spec.ts
generated_at: 2026-12-19T12:33:27.131939+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/ui/lucide-icon-set.spec.ts

## Purpose
Unit tests for the Vuetify icon set that renders lucide components (`lucideIconSet`). Vuetify's `IconValue` is wider than a component (it can be a string or an array). Before this guard, a stray string rendered as an unknown element with no error. These tests lock in the size and stroke attributes and the explicit rejection of non-component icons.

## Key elements
- `render(icon)`: test helper. It mounts a minimal component that renders `lucideIconSet.component` with `{ icon, tag: 'i' }`, the way Vuetify's `VIcon` does. It returns the wrapper.
- Test "renders a lucide component at the text-relative size": renders lucide's `Check` and asserts the `svg` has `width="1.25em"` and `stroke-width="2"`.
- Test "renders every alias the app defines": loops over `Object.values(lucideAliases)` and asserts that rendering each one does not throw.
- Test "refuses %j, which is not a component" (`it.each`): passes the string `'mdi-check'` and the array `['M0 0']`. It expects a thrown `TypeError('lucide set got a non-component icon')`.

## Relationships
- Imports `lucideAliases` and `lucideIconSet` from the app's Vuetify icons module (`@/ui/vuetify/icons.ts`), the code under test.
- Uses `Check` from `lucide-vue-next` as a sample icon.
- Uses the `IconProps` type from `vuetify`.
- Uses `mount` from `@vue/test-utils` and `h` from `vue`, and runs under Vitest.

## Notes
- The alias test only checks that rendering doesn't throw. It doesn't check the output.
- The non-component test compares against a `TypeError` instance, so the error message text is part of the tested contract.
