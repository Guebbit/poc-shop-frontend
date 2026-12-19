---
source: src/modules/cart/tests/e2e/keyboard.cy.ts
source_sha256: 7eb9e4982024c5a02dc7dd10955d92c80a84bd90089eafdcf73e3676e2f443c3
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-19T11:22:41.582956+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/cart/tests/e2e/keyboard.cy.ts

## Purpose
Cypress end-to-end spec for the cart module's keyboard contract. It checks that the cart's pinned navigation entry, which is an icon-only control, shows its name in a tooltip when it receives keyboard focus. It lives in the cart module because the cart is the module that pins an entry. A build without the cart has no pinned entry to focus.

## Key elements
- `SHOWN_TOOLTIP`: selector `.v-tooltip.v-overlay--active .v-overlay__content`. It matches a visible Vuetify tooltip by its active class, since tooltip content has `pointer-events: none`.
- `describe('cart keyboard')`: the suite. Its `beforeEach` runs `cy.visit('/en')` and then `cy.restore()`.
- Test `shows the label of a pinned entry as a tooltip on focus`:
  - Logs in with `cy.loginAs('user')`, revisits `/en`, and waits for an `h1`.
  - Calls `cy.freezeAnimations()` after the visit, so the test checks that the tooltip opens and doesn't race its transition.
  - Focuses the first `[data-test^=pinned-]` element, presses Tab, then presses Shift+Tab using `cy.realPress`. This returns focus to the same control with keyboard focus (`:focus-visible`).
  - Asserts the focused element's `data-test` matches `/^pinned-/`.
  - Asserts exactly one shown tooltip exists, and that the focused element's `aria-label` starts with the trimmed tooltip text.

## Relationships
This file has no graph neighbors and is not imported by or importing any other module in the dependency graph. It is a standalone spec. Its header comment points to a sibling shell spec for the rationale behind using real keystrokes, but that file is not a dependency.

## Notes
- The test uses real keystrokes instead of a bare `.focus()`. The tooltip opens on `:focus-visible`, which a script focus does not set.
- `cy.freezeAnimations()` must run after `cy.visit`, because a page load discards the injected style.
- The test covers two WCAG criteria. 1.4.13 requires the name to show on focus as well as hover. 2.5.3 requires the accessible name to start with the visible tooltip label. The name may go on to include the count and the detail.
- The header comment notes the four e2e shards can leave the browser short of CPU. That is why the animation is frozen.
- The custom Cypress commands `cy.restore`, `cy.loginAs`, `cy.freezeAnimations` and `cy.realPress` are used here but not defined in this file.
