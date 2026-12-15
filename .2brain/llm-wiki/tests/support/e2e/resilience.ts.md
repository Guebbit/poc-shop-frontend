---
source: tests/support/e2e/resilience.ts
generated_at: 2026-12-14T14:28:20.621736+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/support/e2e/resilience.ts

## Purpose
Shared Cypress helpers for two page-agnostic health checks: the page logs no unexpected console output, and it fits its screen (no overflow or clipping). The central resilience spec and each shop module's own resilience spec use them, so every route is held to the same pair of checks without naming specific values. It deliberately uses no random data, since a console spy and a geometry check work against any dataset and generated data would only make failures unreproducible.

## Key elements
- `visitCapturingConsole(path)` – wraps `cy.visit`. In `onBeforeLoad` it puts an array on the app window and wraps `console.error` and `console.warn` to record each call (type and args) before passing it through to the original.
- `assertNoConsoleNoise()` – reads the captured calls from `cy.window()` inside a `should` (so it retries) and fails if any call is not known noise. The failure message includes the JSON of the unexpected calls.
- `assertFitsTheScreen(label)` – calls `cy.checkLayout(label, { viewport: 'desktop', checks: ['overflow', 'clipped'] })`.
- `assertRouteIsHealthy(path, pageAnchor)` – the composite: visit with capture, assert `pageAnchor` exists, then assert no console noise and that the page fits the screen.
- `isKnownConsoleNoise` (internal) – allowlist of ignorable output: Grafana Faro's `console.error` (`args[0]` trimmed equals `'Faro'`), which fires when no collector is reachable under plain `vite dev`, and vue-i18n's `[intlify] Not found ...` lazy-loading warnings.

## Relationships
- Imported by `tests/e2e/specs/resilience.cy.ts` and by the per-module specs `src/modules/{cart,inventory,notes,orders,products,tasks}/tests/e2e/resilience.cy.ts`.

## Notes
- Capture is a plain array property on `win` (`__resilienceConsoleCalls`) rather than a `cy.spy(...).as(...)` alias. A cold `vite dev` first visit can trigger a dependency-discovery reload that discards the window and any spy on it. The array is reattached synchronously in `onBeforeLoad`, so the worst case is an empty array, which cannot cause a false failure.
- Keep the noise allowlist short and justified. Each entry is something the checks stop watching, and unexplained additions weaken them.
- Only string first arguments are matched as noise. Anything else counts as unexpected.
- Layout is checked at the `desktop` viewport only, and only for `overflow` and `clipped`.
