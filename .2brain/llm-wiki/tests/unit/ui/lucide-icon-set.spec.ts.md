---
source: tests/unit/ui/lucide-icon-set.spec.ts
generated_at: 2026-12-14T15:10:41.224673+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/ui/lucide-icon-set.spec.ts

## Purpose
Vitest unit tests for the Vuetify icon set that renders lucide components (`lucideIconSet` in `src/ui/vuetify/icons.ts`). Vuetify's `IconValue` type is wider than a component (it can be a string or an array), and a stray string used to render as an unknown element with no error. These tests check that valid lucide components render correctly and that non-components fail loudly.

## Key elements
- `render(icon)`: local helper that mounts a component rendering `lucideIconSet.component` with `{ icon, tag: 'i' }`, mimicking how Vuetify's `VIcon` calls the set. It returns the mounted wrapper.
- Test "renders a lucide component at the text-relative size": mounts the `Check` icon from `lucide-vue-next` and expects the `svg` to have `width="1.25em"` and `stroke-width="2"`.
- Test "renders every alias the app defines": iterates `Object.values(lucideAliases)` and asserts each renders without throwing.
- Test "refuses … which is not a component": parameterized with `'mdi-check'` (string) and `['M0 0']` (array). Each must throw `TypeError('lucide set got a non-component icon')`.

## Relationships
- No files in the dependency graph are linked to it.
- Imports `lucideAliases` and `lucideIconSet` from the module under test, `@/ui/vuetify/icons.ts`.
- Uses `Check` from `lucide-vue-next`, the `IconProps` type from `vuetify`, and `mount` from `@vue/test-utils`.

## Notes
- The alias test covers only the "does not throw" case. It does not check the rendered output of each alias.
- Because `render` goes through `lucideIconSet.component` directly, rather than a full `VIcon` or a Vuetify plugin setup, the tests don't cover Vuetify's own icon resolution.
