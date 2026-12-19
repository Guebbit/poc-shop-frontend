---
source: src/ui/vuetify/index.ts
generated_at: 2026-12-19T11:58:52.478464+00:00
model: claude-code:claude-sonnet-5-5
---

# src/ui/vuetify/index.ts

## Purpose
Creates and default-exports the app's single Vuetify instance, wiring together the theme, icon set, locale and component `defaults`. It is installed by `src/main.ts`. Vuetify owns colour, typography and component defaults. Tailwind owns spacing, type size, z-index and layout, and aliases the Vuetify colours (see `src/styles/main.css`). Downstream forks restyle the app by editing `src/ui/vuetify/theme.ts` and the `defaults` block here.

## Key elements
- **Default export** is the result of `createVuetify({...})`, configured as follows:
  - `display`: breakpoint config imported from `src/ui/vuetify/breakpoints.ts`.
  - `theme`:
    - `defaultTheme` is `readThemePreference() ?? 'system'`. A saved explicit choice wins. Otherwise Vuetify follows the OS preference.
    - `themes` holds `light` and `dark`.
    - `variations` generates shades such as `primary-darken-1`, which gradients and hover states use.
  - `icons`: `defaultSet` is `'lucide'`, with `aliases` from `lucideAliases` and `sets` from `lucideIconSet`.
  - `locale`: `en` is both the locale and the fallback. `messages` holds Vuetify's own `en` and `it` strings (data-table, pagination, aria-labels, etc.).
  - `defaults`: the app-wide component personality.
    - Buttons: `VBtn` is rounded `lg`, with `text-none` and the `flat` variant.
    - Cards: `VCard` is rounded `xl`.
    - Inputs: `VTextField`, `VTextarea`, `VSelect`, `VAutocomplete`, `VCombobox` and `VFileInput` are `outlined`, `comfortable` density, with `primary` colour.
    - Selection controls: `VCheckbox` and `VSwitch` use `primary` colour, and `VSwitch` is also `inset`.
    - Other components: `VAlert` is `tonal` and rounded `lg`. `VChip` is `pill`. `VPagination` is `circle` with `primary` as its active colour. `VDataTable` has `hover`. `VTooltip` is placed at `top`.
- Side-effect import of `vuetify/styles`.

## Relationships
- `src/ui/vuetify/breakpoints.ts` supplies `display`. Its thresholds mirror Tailwind's, and `mobile` starts below `sm`.
- `src/ui/vuetify/icons.ts` supplies `lucideAliases` and `lucideIconSet`.
- `src/ui/vuetify/theme.ts` supplies the `light` and `dark` theme definitions and `variations`. The colours are data there, and the personality is in this file.
- `tests/cross-cutting/css-guidelines.spec.ts` is a graph neighbour. Its exact interaction with this file isn't visible here.

## Notes
- `readThemePreference()` (imported from `@/infrastructure/theme-preference.ts`) runs once, when the module is evaluated. It sets only the initial theme.
- `LayoutDefault` watches the app locale and keeps Vuetify's locale in sync with vue-i18n (per the file's comment).
- Design-token ownership is explained in `docs/understand/design-system.md`.
- To change how components look by default, edit `defaults` here. To change colours, edit `src/ui/vuetify/theme.ts`.
