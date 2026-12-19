---
source: tests/cross-cutting/css-guidelines.spec.ts
<<<<<<< HEAD
generated_at: 2026-12-14T13:35:35.822711+00:00
=======
source_sha256: 752e2ac800cb8a09bc70cfb642f7de2b6d1e92df1c7425d9e2fb49c695654a88
context_sha256: 3b708707b4e086a7757e95c99d085ae4ab8867370e21f81d535c0ff1609abc09
generated_at: 2026-12-19T06:26:12.129382+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# tests/cross-cutting/css-guidelines.spec.ts

## Purpose
<<<<<<< HEAD
The CSS half of the UI guidelines, enforced as a Vitest suite. It reads the CSS the app ships (`main.css`, every SFC `<style>` block, the splash in `index.html`) plus Vuetify's own CSS. It checks that CSS against rules taken from the Vercel Web Interface Guidelines (WIG:32, 33, 53, 54, 55, 69, 105, 120). Each rule is a function over CSS text. Each is tested on a planted violation (it fires) and on the real files (nothing fires). Nothing is frozen: today's CSS has no hits. A real exception goes in a reasoned allow-list in this file, never into a weaker rule. The register of all checks is `scripts/audit/ui-guidelines/register.yaml`, and the design doc is `docs/understand/design-system.md`.

## Key elements
- `LAYOUT_PROPERTY`: a regex for layout-affecting properties (width/height, inset, top/right/bottom/left, margin, padding, font-size, line-height, min/max sizes).
- `Finding`: a `{ rule, detail }` record.
- `transitionedProperties(value)`: extracts the property names from a `transition` or `transition-property` value. It drops durations, curves and delays, and ignores `none`.
- `usesBareFocus(selector)`: uses `postcss-selector-parser` to detect a bare `:focus` pseudo. `:focus-visible` and `:focus-within` do not count.
- `findingsIn(css)`: parses CSS with PostCSS and returns findings for these rules:
  - `transition-all`
  - `layout-transition`
  - `layout-keyframe`
  - `outline-none`: only when no `:focus-visible` rule draws a replacement. A replacement means an outline, box-shadow or border value that is not `none` or `0`.
  - `bare-focus`
- `shipped`: `[...cssSources(), ...documentCssSources()]`.
- `scriptFiles()`: lists the `.ts` and `.vue` files under `src/`, skipping `tests` folders and spec files (names ending in `.spec.ts`).
- `animatesUnguarded(text)`: true if the text calls `.animate(` or `requestAnimationFrame(` and never mentions `prefers-reduced-motion`.
- `SCRIPT_ANIMATION_ALLOWED`: a reasoned allow-list of files that animate from script. It is empty today.
- Test groups:
  - "the rules fire on a planted violation": positive and negative cases for each rule.
  - "the CSS the app ships":
    - no findings in any shipped source;
    - a canary that the scan read more than one source, including `MAIN_CSS`;
    - `main.css` keeps the global reduced-motion block, with `transition-duration` and `animation-duration` of `0.01ms !important`;
    - no unguarded script animation in `src/`;
    - no stale allow-list entries.
  - "the baseline": checks that `main.css` balances headings with the `text-wrap-style` longhand, and that Vuetify's `html` rule clears `-webkit-tap-highlight-color`. A third case about declaring the browser colour scheme through the Vuetify theme (light and dark) is cut off in the visible content.

## Relationships
- `scripts/css-sources.ts`: supplies `ROOT`, `MAIN_CSS`, `cssSources`, `documentCssSources` and `readRoot`. They locate and read the shipped CSS.
- `src/ui/vuetify/index.ts`: the default `vuetify` export is imported, and the colour-scheme baseline test uses it. The visible content does not show how it is used.
- `scripts/lighthouse/evaluate.ts` and `src/modules/shop-tasks/tests/notices.spec.ts`: they are graph neighbors, but the visible content does not show how they interact with this file.

## Notes
- Rules run on raw CSS text through PostCSS, so they are cheap to unit test with inline strings.
- The `outline-none` rule is lenient only if a `:focus-visible` rule draws a real indicator. A `:focus-visible` rule that only sets `none` or `0` replaces nothing, so both rules are reported.
- Script animation is checked by text match on `.animate(` and `requestAnimationFrame(`. A file passes if it mentions `prefers-reduced-motion` anywhere.
- The Vuetify tap-highlight check reads `node_modules/vuetify/lib/styles/main.css` directly.
=======
A Vitest spec that enforces the CSS half of the project's UI guidelines (Vercel Web Interface Guidelines items WIG:32, 33, 53, 54, 55, 69, 105 and 120). It scans the CSS the app ships (`main.css`, every SFC `<style>` block, the splash in `index.html`) and Vuetify's own CSS. Each rule is a function over CSS text. It is tested on a planted violation, to show the rule fires, and on the real files, to show nothing fires. No violations are frozen as baseline. A real exception must go in a reasoned allow-list in this file, not into a weaker rule. The register of all checks is `scripts/audit/ui-guidelines/register.yaml`, and `docs/understand/design-system.md` has more background.

## Key elements
- `LAYOUT_PROPERTY`: regex of layout-affecting properties (width/height, inset, margin, padding, font-size, line-height, min/max sizes) that must not be animated.
- `Finding`: `{ rule, detail }` record of a violation.
- `transitionedProperties(value)`: extracts property names from a `transition` or `transition-property` value.
- `usesBareFocus(selector)`: uses `postcss-selector-parser` to detect a bare `:focus` pseudo. `:focus-visible` and `:focus-within` are allowed.
- `findingsIn(css)`: parses with PostCSS and returns findings for these rules:
  - `transition-all`
  - `layout-transition`
  - `layout-keyframe`
  - `outline-none`, which is skipped when a `:focus-visible` rule draws a non-`none`/`0` outline, box-shadow or border
  - `bare-focus`
- `shipped`: `[...cssSources(), ...documentCssSources()]`.
- `scriptFiles(directory)`: recursively lists `.ts` and `.vue` files under `src/`, skipping `tests` folders and `*.spec.ts`.
- `animatesUnguarded(text)`: true if the text calls `.animate(` or `requestAnimationFrame(` and never mentions `prefers-reduced-motion`.
- `SCRIPT_ANIMATION_ALLOWED`: reasoned allow-list of script files exempt from the reduced-motion check. It is currently empty.

Test groups:
- **"the rules fire on a planted violation"**: positive and negative cases for each rule.
- **"the CSS the app ships"**:
  - Asserts no findings across `shipped`.
  - Has a canary that some CSS was read and `MAIN_CSS` is among it.
  - Checks `main.css` keeps the global `@media (prefers-reduced-motion: reduce)` block with `transition-duration` and `animation-duration` of `0.01ms !important`.
  - Checks no unguarded script animation.
  - Checks the allow-list has no stale entries.
- **"the baseline"**:
  - `main.css` heading rule `:is(h1…h6)` must set `text-wrap-style: balance`.
  - Vuetify's `html` rule in `node_modules/vuetify/lib/styles/main.css` must set `-webkit-tap-highlight-color: rgba(0, 0, 0, 0)`.
  - A further test declares the browser colour scheme through the Vuetify theme for light and dark. The visible content cuts off partway through it.

## Relationships
- `scripts/css-sources.ts`: provides `ROOT`, `MAIN_CSS`, `cssSources`, `documentCssSources` and `readRoot`. They supply the CSS under test and file paths.
- `src/ui/vuetify/index.ts`: its default export (`vuetify`) is imported for the colour-scheme/theme checks.
- `scripts/lighthouse/evaluate.ts`: no interaction is visible in the shown portion of this file.

## Notes
- The `outline-none` rule is evaluated per source, so a replacement `:focus-visible` style must be in the same CSS text. A `:focus-visible` rule that only sets `none` or `0` does not count as a replacement.
- The `prefers-reduced-motion` check on script animation exists because the CSS kill switch in `main.css` cannot reach `.animate()` or `requestAnimationFrame` animations.
- The "reads some CSS at all" canary guards against an empty scan passing every rule vacuously.
>>>>>>> core
