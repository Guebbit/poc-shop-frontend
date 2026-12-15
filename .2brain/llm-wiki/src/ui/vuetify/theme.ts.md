---
source: src/ui/vuetify/theme.ts
source_sha256: 37ee2b2caec26ba55c70c8cb89eaa33380be9ec2995b0c3194cd2df7945dcbe4
context_sha256: 0d86e080b7f5f6e37926539a4ac81340e1a5bd69d8ccb5d40e4075a112af58c4
generated_at: 2026-12-14T13:33:55.041654+00:00
model: claude-code:claude-sonnet-5-5
---

# src/ui/vuetify/theme.ts

## Purpose
Holds the Vuetify theme as plain data: the light and dark colour maps, the settings for generated colour variations, and a few colour-name lists. It is separate from `index.ts` on purpose. `index.ts` builds the Vuetify instance (it imports `vuetify/styles`, the icon set and a storage read), so a lint rule or a spec can't load it. This file imports only a type from `vuetify`, so tooling and the app read the same colours.

## Key elements
- `light`: `ThemeDefinition` (`as const satisfies`) with `dark: false`. It sets the brand colours (primary `#ff9800`, secondary `#00bcd4`, tertiary), the surface and background colours, and explicit `on-*` colours chosen for WCAG AA contrast. It also sets:
  - `error`, plus `success`, `warning` and `info`, darkened so they pass 4.5:1 as text on their own 12% tonal wash (`VAlert`'s default `tonal` variant).
  - `focus`, a dark keyboard focus ring.
  - `link`, a darkened orange for link text, since `primary` fails contrast as text.
  - `variables['medium-emphasis-opacity']` set to `0.82`.
- `dark`: the dark counterpart, with primary and secondary swapped (cyan leads). It uses a lighter `error` (`#ff8a80`), a cyan `focus`, a light `link`, and the same `0.82` medium-emphasis opacity. It is typed with `satisfies` against `Record<keyof typeof light.colors, string>` and `Record<keyof typeof light.variables, number>`. So a colour or variable key missing from either theme is a type error.
- `variations`: tells Vuetify which colours get `-lighten-N` / `-darken-N` variants: `primary`, `secondary` and `tertiary`, 2 of each. Names like `primary-darken-1` exist only through this block.
- `VARIATION_FAMILIES`: the same three names as a readonly literal tuple. `ThemeColor` derives the variant names from it. `variations.colors` is the same list typed as a mutable `string[]` for Vuetify.
- `VUETIFY_DEFAULT_COLORS`: the colours Vuetify defines in every theme whether or not the theme declares them (including `surface-bright` and `surface-light`), so a template may name them.

## Relationships
- `src/ui/vuetify/index.ts`: builds the Vuetify instance. The header comment says it is the heavy module this file was split from. It is the app-side consumer of these theme definitions.
- `scripts/design-policy.ts`, `tests/cross-cutting/design-tokens.spec.ts` and the `local/theme-token` lint rule: read these colours directly. The header comment says this is why the file has no heavy imports. The design-policy script and the design-tokens spec are listed neighbours. The lint rule is named only in the comment.
- `tests/cross-cutting/design-md-tokens.spec.ts`: a graph neighbour, likely checking tokens against design documentation. Nothing in this file shows how.

## Notes
- Many colour values come with a contrast ratio in a comment (for example the status colours, `focus`, `link` and `medium-emphasis-opacity`). Check those ratios before changing a value.
- Tailwind only aliases these colours. Ownership is explained in `docs/understand/design-system.md`.
- Breakpoint thresholds are not here. They live with the display config.
