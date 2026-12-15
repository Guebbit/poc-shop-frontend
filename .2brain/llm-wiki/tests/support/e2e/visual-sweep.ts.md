---
source: tests/support/e2e/visual-sweep.ts
source_sha256: 90b5c4ce7c0a822fd9ee7beb9d7318e32c400bb29227c9b168e910e64a166296
context_sha256: acba9920c0712cf9c766a6bb189d1ff51aab40138fd5311d1cf20c06b8fca321
generated_at: 2026-12-14T14:30:32.880641+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/support/e2e/visual-sweep.ts

## Purpose
Provides `sweepVisual`, a shared helper that every module's `*.visual.cy.ts` spec uses to run a visual-regression sweep over a set of screens at one authentication level. It stays domain-agnostic, with no screen lists, so modules own their screens and their baselines. Baselines are resolved by `cy.compareSnapshot()` into a `__snapshots__` folder beside each spec, so they are deleted along with the module.

## Key elements
- **`sweepVisual(label, screens, role?)`**: Registers a `describe('visual regression — <label>')`. It creates one `it` per screen per viewport, and signs in as `role` first if one is given (otherwise the sweep runs signed out).
- **`VisualSweepCase`**: The object form of a screen:
  - `name`: baseline filename.
  - `route`: a path, or a lookup that yields one (`SweepRoute`).
  - `readySelector`: the element to wait for before photographing.
  - `prepare`: Cypress steps that reach the state to photograph.
  - `viewports`: defaults to `['desktop']`.
  - `theme`: `'dark'`.
  - `scrollTo`: a selector to scroll to just under the app bar.
  - `redact`: selectors whose text is replaced by the placeholder `'redacted'`.
  - `redactIfPresent`: same, but tolerates no matches (e.g. an empty list).
- **`VisualSweepEntry`**: Either a `[name, route, readySelector]` tuple or a full `VisualSweepCase`. `toCase` normalizes both to the object form using `'name' in entry`.
- **`snapshotName`**: Builds the baseline name `<name>.<viewport>[.dark]`.
- **`reduceMotion`**: Emulates `prefers-reduced-motion: reduce` through the Chrome DevTools protocol, then asserts via `matchMedia` that it took effect.
- **`titleSettled`**: Waits until the first `h1`'s top position has been unchanged for 5 animation frames (gives up after 120), so a smooth scroll can finish.
- **`imagesLoaded`**: Retries until images within two viewport heights have finished loading. Images further down are skipped because lazy ones would never load.
- **`switchDarkAndSettle`**: Calls `cy.freezeAnimations()`, then `switchToDarkTheme()`, then blurs the active element to drop focus rings.
- **`scrollUnderBar`**: Scrolls an element just below the fixed `header` using `scrollIntoView` with duration 0.

## Relationships
- Imports `ViewportName` (type) from `scripts/e2e/viewports.ts`, the layout matrix that supplies the viewport sizes.
- Is used by the per-module visual specs: account, addresses, cart, inventory, locales, notes, observability (admin and realtime), orders, products, shop shell, and tasks.
- Also imports `E2ERole` from `../scenario-description`, `applyViewport` from `./apply-viewport`, and `resolveRoute`, `switchToDarkTheme` and `SweepRoute` from `./sweep-state`.

## Notes
- The `beforeEach` visits `/en`, restores state, then logs in. It deliberately does not do a second warm-up visit of the route: that produced a near-blank page (77 colours instead of about 3100), and a blank baseline is stable, never fails and asserts nothing.
- Phone and tablet cases record with touch enabled (`applyViewport`), because Vuetify has CSS that applies only under `hover: none`.
- The suite is deliberately outside `npm run complete`, behind the separate `test:e2e:visual` script. Fonts and antialiasing still vary between machines, so it works as a report rather than a gate.
- Tests are tagged with a namespaced tag, since a plain `@phone` tag would make the grep plugin's pre-filter drop every visual spec.
- `redact` replaces text rather than hiding it, because hidden text still sizes its column.
- `scrollTo` is used instead of `fullPage`, which would repeat the fixed app bar in each stitched segment.
