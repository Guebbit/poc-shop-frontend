---
source: src/ui/types.ts
source_sha256: f18b10351d8c874fcb7d94d97f58114890d568b2d39e44c56ecf9918363a8737
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T13:33:04.109551+00:00
model: claude-code:claude-sonnet-5-5
---

# src/ui/types.ts

## Purpose
Shared UI-layer types used across organisms and molecules. It lives apart from any one component so neither side of the union has to import the other. It holds the theme-colour typing, the accent type, the row shape for detail cards, and a small filter-type helper.

## Key elements
- `ThemeColor`: every colour name a template may pass to a Vuetify `color` prop or a `--v-theme-*` variable. It is built from three parts:
  - the base colours: declared `light.colors` keys that aren't `on-*`, plus `VUETIFY_DEFAULT_COLORS`;
  - the generated variants: `<family>-lighten|darken-<1|2>`, using `VARIATION_FAMILIES`;
  - the `on-*` text colour for each of those.
- `ThemeAccent`: `'primary' | 'secondary' | 'tertiary'`, extracted from `ThemeColor`. It is the single type for accent props, so adding a fourth accent means one edit.
- `DetailFieldRow`: one labelled row of a record summary card (`RecordAsideCard`). Fields:
  - `label`: already translated, and also the row key, so it must be unique within a card;
  - `value?`: `string | number | null`, and an empty value renders the dash placeholder;
  - `icon?`: a Vue `Component`;
  - `test?`: a test hook.
- `AllOptional<T>`: resolves to `T` if every field is optional, otherwise `never`.
- `VariationLevel`, `BaseThemeColor`, `VariationColor`: internal, not exported. They are the building blocks of `ThemeColor`.

## Relationships
- It imports `light`, `VARIATION_FAMILIES` and `VUETIFY_DEFAULT_COLORS` from `@/ui/vuetify/theme` as types only, so the theme file is the source of truth for the colour names.
- It imports `Component` from `vue`.
- It has no graph neighbours listed. The comments name these users:
  - `CardInfo` and `Home` use `ThemeAccent` as a `variant` prop;
  - `CardMaterialStat` and `ItemDetailLayout` use it as an `accent` prop;
  - `RecordAsideCard` uses `DetailFieldRow`;
  - list pages use `AllOptional` for their filter types.

## Notes
- The `variations` generator in the theme and `VariationLevel` (`1 | 2`) must stay in step. A step added to `variations` without updating `VariationLevel` fails `tests/cross-cutting/design-tokens.spec.ts`, which compares the names this type builds with the ones Vuetify generates.
- `ThemeColor` is a type rather than only a lint rule. A status map in a script, such as `{ draft: 'warning' }`, reaches a template through a variable, which template lint rules can't follow. Typing it as `Record<Status, ThemeColor>` makes `vue-tsc` reject typos and Vuetify palette names.
- `AllOptional` makes "no filters" (`{}`) a valid `T`, which reset and URL hydration rely on. A filter type with a required field resolves to `never`, so the call won't compile.
