---
source: src/modules/stats/tests/mermaid-chart.spec.ts
source_sha256: f64d4c085d9a5f2ad775be2b8223a161042e60226db9be091e5cfbc30f492a13
context_sha256: f0575905f156157215f24739d3d0152c131d0deb76e118a51363e8024d5e0612
generated_at: 2026-12-14T12:54:01.727375+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/stats/tests/mermaid-chart.spec.ts

## Purpose
Vitest unit spec for the `MermaidChart` component, run with the `mermaid` library mocked. It pins the contract with Mermaid (strict security level, errors thrown instead of drawn), how the returned SVG is placed in the DOM, how stale renders are handled, and how failures are shown.

## Key elements
- `mermaidMock` (via `vi.hoisted`): fake `initialize` and `render`. It replaces the `mermaid` default export through `vi.mock`.
- `svgOf(text)`: builds a minimal `{ svg }` answer containing a `<text>` node.
- `mountChart(definition)`: mounts `MermaidChart` with `label: 'Sales per day'`, the real `vuetify` and the real `i18n`.
- `beforeEach`: clears mocks and awaits `loadLocale('en')`.
- Test cases:
  - **Init and render:** `initialize` is called with `securityLevel: 'strict'`, `suppressErrorRendering: true` and `startOnLoad: false`. `render` receives an id string and the definition, and the SVG text appears.
  - **Accessibility:** the `[role=img]` element has `aria-label` equal to the label prop.
  - **Redraw:** the chart redraws when the `definition` prop changes.
  - **Stale render:** when an older render resolves after a newer one, the newer SVG is kept.
  - **Failure:** a rejected `render` shows `[data-test=stats-chart-failed]`.
  - **Unique ids:** two mounted charts call `render` with distinct element ids.
  - **Non-XML labels:** an SVG with non-well-formed HTML in `foreignObject` (`<br>`) still renders, and no `parsererror` appears.

## Relationships
- Tests `src/modules/stats/components/MermaidChart.vue`, and only through its props (`definition`, `label`) and rendered DOM.
- Calls `wireModulesIntoCore()` from `tests/support/unit/wire-modules.ts` at module load, before the mocks and tests are set up.
- Imports `i18n` and `loadLocale` from `@/i18n`, and `vuetify` from `@/ui/vuetify`.

## Notes
- The tests use promise chains with `flushPromises()` and return the promise, not `async`/`await`.
- The stale-render test holds the first `render` promise open with `releaseFirst`, then resolves it last to simulate a slow older render.
