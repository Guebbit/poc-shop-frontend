---
source: tests/cross-cutting/design-tokens.spec.ts
source_sha256: c354d7dcae5b6ded6b7fa929acefdd00caf5714419fa011e1efcb36a037f5490
context_sha256: 5ff48bf2cf287416654e4d44ac756098bc085546eaacde398972d8af3d687a72
generated_at: 2026-12-14T13:36:24.548216+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/cross-cutting/design-tokens.spec.ts

## Purpose
This Vitest spec is the stylesheet half of the design lint. It checks that the colours the CSS uses are the colours the theme defines. It also checks that the colour names the lint derives match the names Vuetify generates. It covers what the AST-level `local/theme-token` lint can't read: `src/styles/main.css`, every `<style>` block (parsed with PostCSS), Vuetify's computed themes, and the boot files.

## Key elements
- **`parsed` / `declarations()`**: every CSS source from `cssSources()`, parsed with PostCSS, and a flat list of `{ file, decl }` for all declarations.
- **`holdsColorLiteral`**: detects colour literals using `isColorLiteral`. Bare colour words are only counted on colour-like properties (`COLOR_PROPERTY` regex) and only if they appear in `CSS_NAMED_COLORS`.
- **Describe "the stylesheet half"** (cases):
  - Sanity check that some CSS is actually read (at least 2 sources and more than 20 declarations).
  - No colour literals in declarations outside `@theme`.
  - Every `var(--v-theme-X)` names a colour from `themeColorNames()`.
  - Light and dark themes declare the same colour keys.
  - `--color-*` aliases in `@theme inline` point only at defined theme colours (more than 10 aliases expected).
  - Width media queries use only breakpoints declared as `--breakpoint-*` in the first parsed source. Rounding allows for `max-width` values like 599.98.
  - `themeColorNames()` equals the colour keys Vuetify computes for both themes via `createVuetify`.
  - `variations.lighten` and `variations.darken` are both 2, matching the `1 | 2` levels in `ThemeColor` (`src/ui/types.ts`).
- **Describe "the boot surfaces"**:
  - `index.html`, `public/favicon/site.webmanifest` and `public/favicon/browserconfig.xml` contain only hex colours present in either theme (`themeValues`, `hexColorsIn`), and at least one hex colour each.
  - The `theme-color` meta tags for light and dark equal each theme's `surface`.
  - The splash's `color` and `background` equal each theme's `on-background` and `background`.
- **`luminance`, `over`, `contrast`**: WCAG helpers. They compute relative luminance, composite a colour at an alpha over a background, and compute the contrast ratio.
- **Describe "secondary text"**: for light and dark, across the `surface`, `background` and `surface-variant` surfaces, and the `on-surface` and `error` inks, medium-emphasis text (the ink at `variables['medium-emphasis-opacity']` over the surface) must reach a contrast ratio of at least 4.5 (AA).

## Relationships
- `scripts/css-sources.ts`: supplies `cssSources()` (file and CSS text pairs), `insideTheme()` (whether a node sits in `@theme`) and `readRoot()` (reads repo files by path for the boot-surface checks).
- `scripts/design-policy.ts`: supplies `isColorLiteral`, `themeColorNames` and `CSS_NAMED_COLORS`. The spec checks that `themeColorNames()` agrees with Vuetify's output.
- `src/ui/vuetify/theme.ts`: supplies `light`, `dark` and `variations`. They are the source of truth for colours, the `medium-emphasis-opacity` variable and the Vuetify instance built in the tests.

## Notes
- The breakpoint test reads declared breakpoints from `parsed[0]`, which it assumes is `main.css`.
- The boot-surface checks compare hex strings, in lowercase for the colour scan. The `theme-color` meta and splash checks compare exact strings against theme values, so casing and formatting in `index.html` must match the theme.
- The contrast helpers assume `#rrggbb` colours and don't handle other formats.
- A Vuetify upgrade that adds or renames generated colours should fail the name-derivation test here, instead of producing false lint findings.
