---
source: tests/support/e2e/resilience.ts
generated_at: 2026-12-19T12:10:33.425687+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/support/e2e/resilience.ts

## Purpose
Shared Cypress helpers that hold any route to two data-independent assertions: the page logs nothing unexpected to the console, and it fits its screen (no overflow or clipping). The central resilience spec and each shop module's own spec use them, so every route gets the same checks. The helpers use no random data, so a failure is reproducible.

## Key elements
- `assertRouteIsHealthy(path, pageAnchor)`: visits the route, asserts the anchor selector exists, then runs the console and layout checks. Most specs call this one.
- `visitCapturingConsole(path)`: runs `cy.visit` with an `onBeforeLoad` hook. The hook wraps `win.console.error` and `win.console.warn` to record each call, and the wrapped methods still call the originals.
- `assertNoConsoleNoise()`: reads the captured calls from `cy.window()` and fails if any are not known noise. The failure message includes the offending calls as JSON.
- `assertFitsTheScreen(label)`: calls `cy.checkLayout(label, { viewport: 'desktop', checks: ['overflow', 'clipped'] })`.
- `isKnownConsoleNoise` (internal): an allowlist for the console filter. It matches a first argument that trims to `Faro`, or that starts with `[intlify] Not found`.
- `CONSOLE_CAPTURE_KEY` (`__resilienceConsoleCalls`), `ConsoleCall` and `WindowWithConsoleCapture` (internal): the property key, entry shape and window type for the capture array.

## Relationships
- Used by `tests/e2e/specs/resilience.cy.ts` and by the per-module specs in `src/modules/{cart,inventory,notes,orders,products,tasks}/tests/e2e/resilience.cy.ts`. Per the file's header comment, these specs share the pair of checks without naming any values.

## Notes
- The capture is a plain array stored on `win`, not a `cy.spy().as()` alias. On a cold `vite dev` start, a dependency-discovery reload can discard the window, and a spy registered on it would be lost without any error. The array is reattached synchronously in `onBeforeLoad`. In the worst case it resets to empty, which cannot cause a false failure.
- Keep the noise allowlist short and justified. Each entry is something the spec no longer watches. Faro's `console.error` fires on every page load because plain `vite dev` has no Alloy collector. The logger appends a newline, so `args[0]` is `'Faro\n'`, which is why the match uses `trim()`. The other entry covers vue-i18n's lazy-loading "Not found key" warning.
- `assertFitsTheScreen` relies on a custom Cypress command, `cy.checkLayout`, defined elsewhere. The Faro noise comes from `src/infrastructure/observability/store.ts`.
- Only non-string first arguments are never treated as noise.
- `assertNoConsoleNoise` only sees calls made after `visitCapturingConsole`. Use them together, or use `assertRouteIsHealthy`.
- The layout check always uses the `desktop` viewport.
