---
source: src/modules/products/tests/e2e/keyboard.cy.ts
generated_at: 2026-12-14T12:22:42.840420+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/products/tests/e2e/keyboard.cy.ts

## Purpose
Cypress end-to-end spec covering keyboard interaction for the products catalogue. It checks that a facet (category) chip can be toggled with both Enter and Space. It lives in the products module rather than in the central `tests/e2e/specs/keyboard.cy.ts`. A facet chip is a products-list control, and the shell-level spec shouldn't depend on this module being present.

## Key elements
- `describe('keyboard')`: the test suite.
- `beforeEach`: visits `/en`, then calls `cy.restore()`. This is a custom command defined elsewhere in the repo. The file doesn't show what it does.
- Test `toggles a facet chip with Enter and with Space`:
  - Visits `/en/products` and asserts that `[data-test=category-chip]` exists.
  - Focuses the first chip and presses Enter with `realPress`. It expects `aria-pressed="true"`.
  - Focuses the first chip again and presses Space. It expects `aria-pressed="false"`.

## Relationships
No dependency-graph neighbors. The file has no imports. At runtime it depends on things defined outside it: the `cy.restore()` command, `realPress` and the `data-test=category-chip` attribute on the products page.

## Notes
- The test depends on state: the Space press only passes if the Enter press left the chip pressed. The chip's initial state must be unpressed, which is presumably what `cy.restore()` ensures.
- It uses the `/en` locale path.
- `realPress` sends real key events rather than synthetic ones, so it exercises native keyboard behavior.
