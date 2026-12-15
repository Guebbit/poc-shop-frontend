---
source: src/modules/cart/tests/e2e/keyboard.cy.ts
source_sha256: 9374e373f03ac1e150bb51f6f468aeba5f0f356dc0bc639dce945bacc8164f33
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T10:57:39.600117+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/cart/tests/e2e/keyboard.cy.ts

## Purpose
Cypress e2e spec for the cart module's keyboard contract. It checks that the cart's pinned navigation entry shows its name as a tooltip when focused with the keyboard. The spec lives in the cart module, not in the shell's keyboard spec, because the cart is what pins an entry. A build without the cart has no pinned entry to focus.

## Key elements
- `SHOWN_TOOLTIP`: selector `.v-tooltip.v-overlay--active .v-overlay__content`. It matches a visible Vuetify tooltip through the active overlay class, because tooltip content has `pointer-events: none`.
- `describe('cart keyboard')` with one test, `shows the label of a pinned entry as a tooltip on focus`:
  - Logs in as `'user'`, visits `/en`, and waits for an `h1`.
  - Freezes animations after the visit so the assertion checks that the tooltip opens, not how it animates.
  - Focuses the first `[data-test^=pinned-]` element, presses Tab, then Shift+Tab with real keystrokes, so focus returns to the same control with `:focus-visible` set.
  - Asserts the focused element's `data-test` matches `/^pinned-/`.
  - Asserts exactly one shown tooltip exists, and that the focused element's `aria-label` starts with the trimmed tooltip text.

## Relationships
No graph neighbors. The file is self-contained in the dependency graph. It uses the Cypress commands `loginAs`, `freezeAnimations` and `realPress` by name, but their definitions are not visible here.

## Notes
- Real keystrokes are required. The tooltip opens on `:focus-visible`, which a script `.focus()` does not set. The initial `.focus()` only positions focus before the Tab and Shift+Tab pair.
- Animations must be frozen after `cy.visit`, because a page load discards the injected style. Without freezing, the test can lose a race with the transition when the four e2e shards leave the browser short of CPU.
- The accessibility rules behind the test:
  - WCAG 1.4.13: the name shows on focus, not only on hover.
  - WCAG 2.5.3: the tooltip text is a prefix of the accessible name. The `aria-label` may go on to the count and detail, but it starts with the label.
- Pinned entries are described as the only remaining icon-only controls on the bar.
