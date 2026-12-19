---
source: tests/cross-cutting/utility-collisions.spec.ts
source_sha256: 5d231d99bba35574d48cdde7e604f4b57f9551bd69b706041fc726a115bf940d
context_sha256: 9e4624abebf434c8a481b5a04d262a133b40cd349dea17332d98dccd759da2cb
generated_at: 2026-12-19T12:03:28.890168+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/cross-cutting/utility-collisions.spec.ts

## Purpose
Vuetify and Tailwind both generate utility classes. When a name exists in both, whichever layer comes later in `main.css` wins. This Vitest spec measures which class names mean something different in each library and checks them against the list of ambiguous utilities in `scripts/design-policy.ts`. A Vuetify or Tailwind upgrade that adds a collision fails the spec. So does a listed entry that no longer collides.

## Key elements
- **`vuetifyUtilities()`**: parses `node_modules/vuetify/dist/vuetify.css` with postcss. It collects single-class rules from `vuetify-utilities*` layers, keyed by class name.
- **`tailwindBuild(candidates)`**: gets a builder from `tailwindBuilder()` and builds every candidate class. It returns the generated rules by class name and the `:root` theme variables.
- **`declarationsOf`**: returns a rule's declarations and drops `--tw-*` properties.
- **`normaliseValue`**: puts values in a common form. It resolves theme variables and `--tw-border-style` (to `solid`) and converts rem to px. It evaluates `calc(px * n)`, maps `thin` to `1px` and `flex-start`/`flex-end` to `start`/`end`, and lowercases.
- **`expandProperty`**: expands Tailwind's logical `margin`/`padding` `-inline`/`-block` shorthands into physical sides. It maps Vuetify's logical `border-*` sides to physical ones.
- **`normalise`**: builds a property-to-value map per rule. It also normalises `0px` to `0` and converts opacity percentages to fractions.
- **`collides`**: true if the two rules share no property, or if any shared property has different values.
- **`measuredCollisions`**: returns the sorted class names present in both libraries that collide.
- **Test cases**:
  1. Every measured collision matches a `pattern` regex in the `ambiguousUtilities` entries of `DESIGN_POLICY`.
  2. No collision name starts with `rounded`.
  3. The stylesheet at `src/styles/main.css` imports `tailwindcss/utilities.css` with `source(none)` and has `@source '../'`.

## Relationships
- `scripts/design-policy.ts`: supplies `DESIGN_POLICY`, whose `ambiguousUtilities` entries are the allow-list of known collisions.
- `scripts/css-sources.ts`: supplies `ROOT`, used to locate the Vuetify CSS and the app's main stylesheet.
- `scripts/tailwind-build.ts`: supplies `tailwindBuilder()`, which compiles the app's main stylesheet and builds candidate classes.

## Notes
- The header comment says case 1 also fails when a listed entry stopped colliding. The visible assertion only checks that each measured collision is listed.
- The `rounded` check relies on the main stylesheet giving Tailwind's radius scale Vuetify's values. Any `rounded*` collision fails.
- `source(none)` plus `@source '../'` limits Tailwind's scanning to `src/`. A doc that mentions a class name therefore cannot change the app's CSS.
- A name only counts as a collision if both libraries generate it. Tailwind classes with no Vuetify counterpart are ignored.
