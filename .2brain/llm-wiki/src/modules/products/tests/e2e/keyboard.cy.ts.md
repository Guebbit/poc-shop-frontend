---
source: src/modules/products/tests/e2e/keyboard.cy.ts
generated_at: 2026-12-19T11:39:31.010205+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/products/tests/e2e/keyboard.cy.ts

## Purpose
A Cypress end-to-end spec that checks keyboard operation of the products list's facet chips. It lives in the products module, not in the central `tests/e2e/specs/keyboard.cy.ts`, because a facet chip is a products-list control. This keeps the shell-level spec from depending on the products module being present.

## Key elements
- `describe('keyboard')`: the only suite in the file.
- `beforeEach`: visits `/en`, then calls `cy.restore()`.
- Test `toggles a facet chip with Enter and with Space`:
  - Visits `/en/products` and asserts that `[data-test=category-chip]` exists.
  - Focuses the first chip and presses `Enter` with `realPress`. It expects `aria-pressed="true"`.
  - Focuses the first chip again and presses `Space`. It expects `aria-pressed="false"`.

## Relationships
The file has no dependency-graph neighbors and no imports. At runtime it depends on things defined elsewhere:
- The custom Cypress command `cy.restore()`.
- The `realPress` command, which comes from a real-events plugin.
- The `data-test=category-chip` attribute on the products page.
- The `/en` and `/en/products` routes.

## Notes
- Because `Enter` turns the chip on and `Space` turns it off, the test assumes the chip starts unpressed.
- The first chip is re-queried with `cy.get(...).first()` before each assertion, and it is re-focused before each key press.
- `realPress` is used instead of `type`. The file doesn't say why.
