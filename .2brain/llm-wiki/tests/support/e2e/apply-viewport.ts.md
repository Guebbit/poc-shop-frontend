---
source: tests/support/e2e/apply-viewport.ts
source_sha256: 0d32d68955ecdf1a84ffe2d4543c5c4441367ae0633ca79a147ef73cf2416898
context_sha256: ff27945df6abcf86980e70130fe3cabc37d0db5185475d37cf30ccbcb98ca34e
generated_at: 2026-12-14T14:25:24.654936+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/support/e2e/apply-viewport.ts

## Purpose
Cypress E2E helper that lays the app out at a named device size and as that device's input type. It is the single place specs set viewport size, so every spec gets the same size assertion and touch setup.

## Key elements
- `applyViewport(name: ViewportName): void` — the only export. Looks up `width`, `height` and `touch` from `VIEWPORTS[name]`, then:
  - calls `cy.viewport(width, height)`;
  - calls `cy.enableTouch()` if the entry's `touch` flag is set, otherwise `cy.resetTouch()`;
  - asserts via `cy.window()` (logging off) that `[win.innerWidth, win.innerHeight]` deep-equals `[width, height]`, with the message `viewport <name>`.

## Relationships
- Imports `VIEWPORTS` and the `ViewportName` type from `scripts/e2e/viewports.ts`, which defines the named device sizes and their `touch` flags.
- It is used by the specs and support files listed as neighbors: the module E2E specs (cart, locales, notifications, orders, products), `tests/e2e/specs/*` (keyboard, layout-checks, nav-current, touch, and the `fr5-shopping-on-a-phone` journey), and `a11y-sweep.ts` and `action-table.ts` in `tests/support/e2e/`.

## Notes
- `cy.enableTouch` and `cy.resetTouch` are Cypress commands that this file calls but does not define.
- The size assertion exists so that a clamped window fails here rather than somewhere distant. Cypress scales the app iframe when the window is smaller than the viewport, but the page still reports the viewport's size. A mismatch therefore means the viewport did not apply.
- Touch emulation is reset explicitly for non-touch entries, so a touch viewport does not leak into later specs.
