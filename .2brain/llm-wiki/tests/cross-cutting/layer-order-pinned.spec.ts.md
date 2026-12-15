---
source: tests/cross-cutting/layer-order-pinned.spec.ts
source_sha256: 77ff6fe4d5270f24c51c92444e970a314886c979aaac78526d1cb8a8b0a1504a
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T13:37:27.692662+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/cross-cutting/layer-order-pinned.spec.ts

## Purpose
A Vitest test that checks the CSS `@layer` order declared in `index.html` is identical to the one declared at the top of `src/styles/main.css`. A layer's place in the cascade is set by the first rule that names it. The bundler may load a component's chunk CSS before `main.css`, so the order must also be stated in the HTML. Without that, Vuetify's reset would outrank its own components, and a small button would render at 16px.

## Key elements
- `layerOrder(path)`: reads a file and finds the first `@layer a, b, c;` statement with the regex `/@layer ([\w, \n-]+);/`. It returns the layer names as a trimmed array in listed order. If no statement matches, it returns `['']`.
- `describe('the @layer order')` with one test, `is stated in index.html exactly as in main.css`:
  - It reads the order from `src/styles/main.css`.
  - It asserts that order has more than one layer.
  - It asserts `index.html` yields an equal array, so the order and the names must both match.

## Relationships
This file has no dependency-graph neighbors and imports nothing from the project. It uses only `node:fs` and `vitest`.

## Notes
- The test reads `index.html` and `src/styles/main.css` directly from disk with `readFileSync`. The paths are relative, so the test only works when run from the repository root.
- Only the first `@layer` statement in each file is compared. The pattern allows only word characters, commas, whitespace and hyphens between `@layer` and the semicolon. A name with other characters, such as a dot, would stop that statement from matching.
- The `length > 1` assertion stops the test passing trivially if `main.css` has no statement or only one layer.
