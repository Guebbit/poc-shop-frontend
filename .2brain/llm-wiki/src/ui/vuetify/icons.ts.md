---
source: src/ui/vuetify/icons.ts
source_sha256: 54b385d78a94ed7752bc44f9350c37ed109a54d8c4e8c59780e6b6fc1674c643
context_sha256: 0a1df6cc43422f30ff78adfe5322ac5ded5fb61fa62be1d02747e11e2604dc9b
generated_at: 2026-12-14T13:33:29.963635+00:00
model: claude-code:claude-sonnet-5-5
---

# src/ui/vuetify/icons.ts

## Purpose
Makes lucide (`lucide-vue-next`) the icon system for Vuetify. It keeps the app on one icon library and avoids shipping the `@mdi/font` icon-font payload. Vuetify's internal icon names resolve to lucide components, and views can also pass lucide components directly to any `icon` prop.

## Key elements
- **`lucideAliases: IconAliases`** maps each internal Vuetify icon name to a lucide component. It covers:
  - Standard Vuetify aliases such as `collapse`, `complete`, `cancel`, `close`, `delete`, `clear`, `success`, `info`, `warning`, `error`, `prev`, `next`, the checkbox and radio states, `sortAsc`/`sortDesc`, `expand`, `menu`, `dropdown`, `rating*`, `loading`, `first`/`last`, `unfold`, `file`, `calendar`, `clock`, `treeview*`, `eyeDropper` and `upload`.
  - Extra aliases for hotkey glyphs (used by `v-hotkey` and similar): `color`, `command`, `ctrl`, `space`, `shift`, `alt`, `enter`, `arrowup`, `arrowdown`, `arrowleft`, `arrowright` and `backspace`.
- **`lucideIconSet: IconSet`** is an object with a single `component` render function. It takes `IconProps` and returns `h(props.icon, { size: '1.25em', strokeWidth: 2 })`. This sizes lucide icons relative to the surrounding text so they match Vuetify's default icon-font metrics.

## Relationships
- `src/ui/vuetify/index.ts` is the neighboring module in the dependency graph. It is the Vuetify setup entry point, and this file supplies the alias map and icon set for it to register as Vuetify's icon configuration.

## Notes
- `lucideIconSet.component` throws a `TypeError` if `props.icon` is not a function. Strings and arrays are valid `IconValue`s in Vuetify, but this set rejects them. Only components, either resolved from `lucideAliases` or passed directly, work.
- Several aliases share one icon, so they look identical: `cancel`, `close`, `delete` and `clear` all use `X`, and `warning` and `error` both use `CircleAlert`. `ratingEmpty` and `ratingFull` both use `Star`, so rating states aren't distinguished by glyph. `ctrl` uses `ChevronUp`.
- To add an alias, import the lucide icon and add a key to `lucideAliases`.
