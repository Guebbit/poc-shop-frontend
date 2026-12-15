---
source: tests/cross-cutting/utility-collisions.spec.ts
generated_at: 2026-12-14T13:41:35.459945+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/cross-cutting/utility-collisions.spec.ts

## Purpose
Vuetify and Tailwind both generate utility classes. When both generate the same class name, the one in the later layer (`main.css`) wins. This Vitest spec compares the two libraries' output and checks the result against the `ambiguousUtilities` list in `scripts/design-policy.ts`. A Vuetify or Tailwind upgrade that adds a collision fails the test. So does a listed entry that no longer collides.

## Key elements
- `REM`: 16, used to convert `rem` values to `px`.
- `declarationsOf`: returns a rule's `[prop, value]` declarations. It drops comments, nested rules and `--tw-*` properties.
- `normaliseValue`: puts values in a common form:
  - Resolves theme variables, and treats `var(--tw-border-style)` as `solid`.
  - Converts rem to px and evaluates `calc(px * n)`.
  - Maps `thin` to `1px`, `flex-start`/`flex-end` to `start`/`end`, and lower-cases the result.
- `expandProperty`: rewrites Vuetify's logical border sides (`border-block-start`, etc.) to physical ones. It also expands Tailwind's `margin`/`padding` `-inline`/`-block` shorthands into physical sides.
- `normalise`: builds a property-to-value `Map` for a rule. It also collapses `0px` to `0` and turns percentage opacity into a fraction.
- `vuetifyUtilities`: parses `node_modules/vuetify/dist/vuetify.css`. It collects single-class rules from `vuetify-utilities*` layers.
- `tailwindBuild`: uses `tailwindBuilder()` to compile the app's Tailwind CSS for the given candidate classes. It returns the generated rules by class name and the `:root` theme variables.
- `collides`: true if the two rules share no property, or if any shared property has different values.
- `measuredCollisions`: builds every Vuetify utility name in Tailwind and returns the sorted names that collide.
- Tests:
  - Every measured collision matches a pattern in the `ambiguousUtilities` list.
  - No collision name starts with `rounded`.
  - The app's main stylesheet imports `tailwindcss/utilities.css` with `source(none)` and has `@source '../'`.

## Relationships
- `scripts/design-policy.ts`: supplies `DESIGN_POLICY`, whose `ambiguousUtilities` entries each provide a `pattern` used as a `RegExp`.
- `scripts/css-sources.ts`: supplies `ROOT`, used to locate the Vuetify CSS and the app's stylesheet at `src/styles/main.css`.
- `scripts/tailwind-build.ts`: supplies `tailwindBuilder`, which compiles Tailwind for the build.
- `scripts/lighthouse/evaluate.ts` and `src/modules/shop-tasks/tests/notices.spec.ts` are graph neighbors. The file's content shows no direct use of either.

## Notes
- The test only checks that each collision is listed. It does not check that a listed entry is correct. The header says a listed entry that stopped colliding should also fail, but the visible test only filters collisions against the list. No visible assertion covers stale entries.
- Radius (`rounded*`) collisions are never allowed. The comment explains that the stylesheet gives Tailwind's scale Vuetify's values.
- The `source(none)` and `@source '../'` checks are regex tests on the CSS text. Their purpose is to keep docs that mention class names from changing the app's CSS.
