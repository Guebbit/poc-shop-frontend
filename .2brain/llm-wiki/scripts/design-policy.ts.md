---
source: scripts/design-policy.ts
source_sha256: a7c3a3181cd87ad9ff13cf1687ca0803feec2f69ee5de9f263696a5f9ea41e02
context_sha256: f1858751691262ef4c799ecde2afdf2ae7033fbc36d0e599d099e3c10e9866ea
generated_at: 2026-12-14T09:33:35.506530+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/design-policy.ts

## Purpose
The single place for the design lint rules' tunable settings. It is pure data: it imports only the theme's colour maps, so specs can load it without a browser. `eslint.config.ts` reads it (through `scripts/eslint/design-config.ts`), as do the `local/*` design rules and the design specs under `tests/`. The file's header points to `docs/understand/design-system.md` for what each knob means.

## Key elements
- **`DesignSeverity`** – type, `'error' | 'off'`. Every check is set to `error`, because CI's `--max-warnings 0` turns warnings into errors anyway.
- **`themeColorNames()`** – returns the set of colour names a template may use. It is derived from the theme, not listed by hand, and combines:
  - the light theme's declared keys;
  - Vuetify's default colours;
  - `lighten-N` / `darken-N` variants for each family in `VARIATION_FAMILIES`;
  - an `on-*` variant of each name.
- **`AmbiguousUtility`** – interface (`pattern`, `restrict`, `message`) for class names that both Vuetify and Tailwind generate with different meanings.
- **`RestrictedClass`** – interface (`pattern`, `message`) for a refused class pattern.
- **`DESIGN_POLICY`** – the `as const` config object:
  - `rootFontSize` (16), used for rem-to-px canonicalisation.
  - `colorKeywords`: `transparent`, `currentcolor`, `inherit`.
  - `severity`: one entry per check (canonical, conflicting, deprecated, duplicate, hoverOnly, mobileStrategy, restricted, themeToken, unknown classes).
  - `vuetifyOwnedClasses`: currently only `elevation-N`.
  - `ambiguousUtilities`: `w-`/`h-` percentages, `h-screen`, `order-first`/`order-last`, `align-baseline`, `text-wrap`, and `bg-black|white|transparent`. The last one has `restrict: false`.
  - `restrictedClasses`: ordered refusals for `vh` arbitrary values, `white`/`black` colour utilities, z-index of 100 or more, `hover:`-only cues, `transition-all`, `outline-none`/`outline-0`, and any other arbitrary `[...]` value.
  - `mobileStrategy`: tag and binding names for `v-dialog` (`fullscreen`), the data-table tags, the single allowed table owner `src/ui/organisms/DataTable.vue`, `v-table`, and the `focusable-scroll` directive.
  - `cssInvasiveness`: `localZIndexMax` (9) and `disallowedUnits` (`vh`).
  - `tailwindEntryPoint`: `src/styles/main.css`.
  - `colorProps`: Vuetify props that take a theme colour (`color`, `bg-color`, `base-color`, and so on).
- **`CSS_NAMED_COLORS`** – `ReadonlySet<string>` of the CSS Color Module Level 4 named colours, in lower case. A string that is exactly one of these counts as a colour literal.

## Relationships
- **`src/ui/vuetify/theme.ts`** – the only import. `themeColorNames()` uses `light`, `variations`, `VARIATION_FAMILIES` and `VUETIFY_DEFAULT_COLORS` from it.
- **`eslint.config.ts`** and **`scripts/eslint/design-config.ts`** – consume the policy to configure the design lint.
- **`scripts/eslint/index.ts`, `mobile-strategy.ts`, `theme-token.ts`** – the `local/*` rules that read these settings. `mobile-strategy.ts` uses `mobileStrategy`, and `theme-token.ts` is tied to colour names, `colorProps` and colour literals.
- **`scripts/audit/css-invasive/scan.ts`** – uses the `cssInvasiveness` thresholds.
- **`tests/cross-cutting/design-tokens.spec.ts`** – compares `themeColorNames()` with the set Vuetify itself computes.
- **`tests/cross-cutting/utility-collisions.spec.ts`** – checks `ambiguousUtilities` against the real set of colliding utilities.

## Notes
- In `restrictedClasses`, the first match wins. Specific refusals must come before the catch-all arbitrary-value `\[` pattern.
- A legitimate one-off class is allowed with `eslint-disable-next-line better-tailwindcss/no-restricted-classes -- <why>`. A recurring value should instead become a token in `@theme` in `src/styles/main.css`.
- `ambiguousUtilities` reflects the last measurement of Vuetify's utilities against `main.css`. The spec holds it to the real set.
- Radius names are deliberately not listed. `main.css` gives Tailwind's radius scale Vuetify's values.
- Tailwind's shadow namespace is wiped, so `elevation-N` is the sanctioned way to a theme-following shadow.
