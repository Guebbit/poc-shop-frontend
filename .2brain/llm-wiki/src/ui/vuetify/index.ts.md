---
source: src/ui/vuetify/index.ts
generated_at: 2026-12-14T13:33:44.942174+00:00
model: claude-code:claude-sonnet-5-5
---

# src/ui/vuetify/index.ts

## Purpose
Creates and exports the app's single Vuetify instance. It combines the theme, icon set, locale and component `defaults` in one place. Vuetify owns colour, typography and component defaults. Tailwind owns spacing, type size, z-index and layout, and aliases the Vuetify colours (see `src/styles/main.css`). Downstream projects restyle the app by editing `src/ui/vuetify/theme.ts` and the `defaults` block here.

## Key elements
- **Default export**: the result of `createVuetify({...})`. `src/main.ts` installs it.
- **`display`**: breakpoint thresholds, imported from `src/ui/vuetify/breakpoints.ts`.
- **`theme`**:
  - `defaultTheme` is `readThemePreference()` (from `src/infrastructure/theme-preference.ts`, imported as `@/infrastructure/theme-preference.ts`) and falls back to `'system'`, the OS preference.
  - `themes` are `{ light, dark }`.
  - `variations` generates colour variants such as `primary-darken-1`, used by gradients and hover states.
- **`icons`**: the default set is `lucide`. Aliases and the set come from `src/ui/vuetify/icons.ts`.
- **`locale`**: `en` with `en` as fallback. Messages for `en` and `it` come from `vuetify/locale`.
- **`defaults`**: app-wide component props:
  - Buttons: `VBtn` is rounded `lg`, flat, with `text-none`.
  - `VCard` is rounded `xl`.
  - Inputs (`VTextField`, `VTextarea`, `VSelect`, `VAutocomplete`, `VCombobox`, `VFileInput`) are outlined, comfortable density, with the primary colour.
  - `VCheckbox` and `VSwitch` use the primary colour, and the switch is inset.
  - `VAlert` is tonal and rounded `lg`.
  - `VChip` is a pill.
  - `VPagination` is circular with primary as the active colour.
  - `VDataTable` has hover enabled.
  - `VTooltip` is placed at the top.
- Imports `vuetify/styles` for its side effect, which loads the global Vuetify CSS.

## Relationships
- `src/ui/vuetify/breakpoints.ts` supplies `display`. Its thresholds mirror Tailwind's, and `mobile` starts below `sm`.
- `src/ui/vuetify/icons.ts` supplies `lucideAliases` and `lucideIconSet`.
- `src/ui/vuetify/theme.ts` supplies the `light` and `dark` themes and `variations`. The colours are data there, and the personality lives here.
- `tests/cross-cutting/css-guidelines.spec.ts` is related through the dependency graph. Its contents are not shown, so no specific interaction is documented here.

## Notes
- The theme defaults to `'system'` unless the visitor has explicitly toggled the theme before. `readThemePreference()` is evaluated once, when the module loads.
- Per-view overrides win over `defaults`.
- `LayoutDefault` watches the app locale to keep Vuetify's strings in sync with vue-i18n.
- Design-token ownership is explained in `docs/understand/design-system.md`.
