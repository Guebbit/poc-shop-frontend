---
source: tests/cross-cutting/css-guidelines.spec.ts
source_sha256: 752e2ac800cb8a09bc70cfb642f7de2b6d1e92df1c7425d9e2fb49c695654a88
context_sha256: 46cb71fea3459c84bef2d9bf2b934edaba185680c6b3b84ce8130defeb70e2b7
generated_at: 2026-12-19T12:00:06.750554+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/cross-cutting/css-guidelines.spec.ts

## Purpose
A Vitest spec that enforces the CSS half of the project's UI guidelines (Vercel Web Interface Guidelines WIG:32, 33, 53, 54, 55, 69, 105, 120). It scans the CSS the app ships (`main.css`, every SFC `<style>` block, the splash in `index.html`) and Vuetify's own CSS. Each rule is a function over CSS text. It is tested on a planted violation (the rule fires) and on the real files (nothing fires). A real exception goes in a reasoned allow-list in this file, never in a weaker rule. The check register is `scripts/audit/ui-guidelines/register.yaml`, and the design documentation is `docs/understand/design-system.md`.

## Key elements
- `LAYOUT_PROPERTY`: regex for layout properties (width/height, inset/top/left…, margin, padding, font-size, line-height, min/max sizes). Animating these is flagged.
- `Finding`: `{ rule, detail }` result shape.
- `transitionedProperties(value)`: extracts the property names from a `transition` or `transition-property` value, ignoring durations, curves and `none`.
- `usesBareFocus(selector)`: uses `postcss-selector-parser` to detect a plain `:focus` pseudo. `:focus-visible` and `:focus-within` are allowed.
- `findingsIn(css)`: parses CSS with PostCSS and returns findings for these rules:
  - `transition-all`
  - `layout-transition`
  - `layout-keyframe`
  - `outline-none`: only if no `:focus-visible` rule draws a replacement. A replacement made of `none` or `0` values does not count.
  - `bare-focus`
- `shipped`: `cssSources()` plus `documentCssSources()`, each with its source file.
- `scriptFiles()`: lists `.ts` and `.vue` files under `src/`, skipping `tests` folders and `*.spec.ts`.
- `SCRIPT_ANIMATION` and `animatesUnguarded(text)`: flag `.animate(` or `requestAnimationFrame(` in a file that never mentions `prefers-reduced-motion`.
- `SCRIPT_ANIMATION_ALLOWED`: the reasoned allow-list of files exempt from the script-animation rule. It is empty today.

Test groups:
- **"the rules fire on a planted violation"**: one case per rule on inline CSS or script strings.
- **"the CSS the app ships"**:
  - No hits across `shipped`.
  - A canary that some CSS was read, including `MAIN_CSS`.
  - `main.css` keeps the global `prefers-reduced-motion` block with `0.01ms !important` transition and animation durations.
  - No unguarded script animation under `src/`.
  - The allow-list has no stale entries.
- **"the baseline"** (the visible part):
  - Headings in `main.css` use `text-wrap-style: balance` (the longhand). The shorthand `text-wrap` fails the check.
  - Vuetify's `html` rule in `node_modules/vuetify/lib/styles/main.css` sets `-webkit-tap-highlight-color: rgba(0, 0, 0, 0)`.
  - A case on declaring the browser colour scheme through the Vuetify theme, for light and dark. It is cut off in the visible source.

## Relationships
- `scripts/css-sources.ts`: supplies `ROOT`, `MAIN_CSS`, `cssSources`, `documentCssSources` and `readRoot`. It decides which CSS is scanned.
- `src/ui/vuetify/index.ts`: the Vuetify instance is imported by the colour-scheme baseline test, which checks the Vuetify theme.
- `scripts/lighthouse/evaluate.ts` and `src/modules/shop-tasks/tests/notices.spec.ts` are graph neighbors. The visible part of this file shows no direct use of either.

## Notes
- The current CSS has no hit of any rule, and nothing is frozen or baselined.
- The "reads some CSS at all" canary guards against an empty scan passing every rule.
- Reduced-motion for CSS is handled by the global kill switch in `main.css`. Script animation is not covered by it, so it is checked separately.
