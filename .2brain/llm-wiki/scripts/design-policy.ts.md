---
source: scripts/design-policy.ts
source_sha256: a7c3a3181cd87ad9ff13cf1687ca0803feec2f69ee5de9f263696a5f9ea41e02
context_sha256: 1270a4e0f537427928c883ae5eaa1792aa6b652597043edf3290cc27bc2028ad
generated_at: 2026-12-19T10:49:27.791206+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/design-policy.ts

## Purpose
Single source of truth for the design lint rules' tunable settings. It is pure data: it imports only the theme's colour maps from `src/ui/vuetify/theme`, so design specs can load it without a browser. It is consumed by `eslint.config.ts` (via `scripts/eslint/design-config.ts`), the `local/*` design rules, and the specs under `tests/`. The header points to `docs/understand/design-system.md` for what each knob means and how to change it.

## Key elements
- `DesignSeverity` – type `'error' | 'off'`. Every design check is set to `error`, because CI's `--max-warnings 0` turns warnings into errors anyway.
- `themeColorNames()` – returns the set of colour names a template may use, derived from the theme. It combines:
  - the keys of `light.colors` (excluding `on-*`);
  - `VUETIFY_DEFAULT_COLORS`;
  - `lighten-N` / `darken-N` variants for each of `VARIATION_FAMILIES`, with step counts taken from `variations`;
  - an `on-*` colour for each name, plus any `on-*` keys the theme declares.
- `AmbiguousUtility` / `RestrictedClass` – interfaces for the two kinds of class rules. An ambiguous utility has `pattern`, `restrict` and `message`. A restricted class has `pattern` and `message`.
- `DESIGN_POLICY` – the `as const` policy object:
  - `rootFontSize` (16): rem-to-px conversion for the canonicaliser.
  - `colorKeywords`: `transparent`, `currentcolor` and `inherit`, which the colour-literal check lets through.
  - `severity`: a level for each check (canonical, conflicting, deprecated, duplicate, hover-only, mobile strategy, restricted, theme token and unknown classes).
  - `vuetifyOwnedClasses`: currently only `^elevation-\d{1,2}$`.
  - `ambiguousUtilities`: names that Vuetify and Tailwind both generate with different meanings. Examples are `w-`/`h-` percentages, `h-screen`, `order-first`/`order-last`, `align-baseline`, `text-wrap` and `bg-black|white|transparent`. All are restricted except the `bg-*` entry.
  - `restrictedClasses`: refused patterns, evaluated first match wins. They cover `vh` arbitrary values, `white`/`black` colours, z-index of 100 or more, touch-unsafe `hover:` cues, `transition-all`, `outline-none`/`outline-0`, and a catch-all for any arbitrary `[` value.
  - `mobileStrategy`: tag and binding names for `local/mobile-strategy`. It requires `v-dialog` to bind `fullscreen`, restricts data tables to `src/ui/organisms/DataTable.vue`, and requires `v-table` to use the `focusable-scroll` directive.
  - `cssInvasiveness`: `localZIndexMax` (9) and `disallowedUnits` (`vh`) for the CSS audit.
  - `tailwindEntryPoint`: `src/styles/main.css`.
  - `colorProps`: Vuetify props that take a theme colour (`color`, `bg-color`, `base-color`, `active-color`, `slider-color`, `track-color`, `icon-color`).
- `CSS_NAMED_COLORS` – a `ReadonlySet` of the lower-case CSS Color Level 4 named colours. A string that exactly matches one is treated as a colour literal.

## Relationships
- `src/ui/vuetify/theme.ts`: supplies `light`, `variations`, `VARIATION_FAMILIES` and `VUETIFY_DEFAULT_COLORS`, which `themeColorNames()` builds on.
- `eslint.config.ts` and `scripts/eslint/design-config.ts`: the config reads the policy. `eslint.config.ts` reaches it through `design-config.ts`.
- `scripts/eslint/mobile-strategy.ts` and `scripts/eslint/theme-token.ts`: the `local/mobile-strategy` and theme-token rules take their settings from `mobileStrategy`, `colorProps`, `CSS_NAMED_COLORS` and `themeColorNames()`.
- `scripts/audit/css-invasive/scan.ts`: uses the `cssInvasiveness` thresholds.
- `tests/cross-cutting/design-tokens.spec.ts`: compares `themeColorNames()` with the set Vuetify computes, so a Vuetify upgrade that changes generated colours fails there.
- `tests/cross-cutting/utility-collisions.spec.ts`: computes the real set of colliding utilities and holds `ambiguousUtilities` to it.

## Notes
- The `restrictedClasses` order matters. The first match wins, so the catch-all `\[` entry stays last.
- A genuine one-off can bypass a restriction with `eslint-disable-next-line better-tailwindcss/no-restricted-classes -- <why>`.
- Tokens added to `@theme` in `src/styles/main.css` become legitimate classes without changing this file.
- The radius scale is deliberately absent from `ambiguousUtilities`, because `main.css` gives Tailwind's radius scale Vuetify's values.
- The file is a sibling of `module-manifest.ts`, which `eslint.config.ts` also imports.
