---
source: tests/support/e2e/dialog-keyboard.ts
source_sha256: 32194332fd847f34090f736dfe4d2b34b72c07c7fe5f9440e8dedec18aa83114
context_sha256: 0803e6e650b76761df913e7a3fb1d488d8c82e96b9dff63cfe24a235e9db65a9
generated_at: 2026-12-14T14:26:02.468081+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/support/e2e/dialog-keyboard.ts

## Purpose
A Cypress support helper that asserts the keyboard contract of a modal dialog in a single call. It follows the WAI-ARIA Authoring Practices Dialog (Modal) pattern: focus moves in on open, Tab stays inside, Escape closes, and focus returns to the opener. It uses real key presses (`cypress-real-events`) because a focus trap is browser behaviour and a synthetic `Tab` doesn't move focus.

## Key elements
- `expectDialogKeyboardPattern(opener, dialog, options?)` — the exported assertion. It does the following:
  1. Registers a `cy.intercept` on `POST|PUT|PATCH|DELETE` requests to `${apiUrl}/**`, with `apiUrl` read via `cy.env`. Each request is recorded in a `writes` list and then continued.
  2. Focuses the opener and presses Enter, then expects the dialog to be visible and focus to be inside an active overlay.
  3. Counts the focusable controls in the dialog and presses Tab that many times plus one, checking after each press that focus is still inside the active overlay.
  4. Presses Escape and expects the dialog to no longer exist.
  5. Checks focus: if the opener still exists, focus must match it. If not, and `fallbackFocus` is given, focus must match that selector.
  6. Asserts that `writes` is empty.
- `DialogKeyboardOptions` — options interface with one optional field, `fallbackFocus`: a selector that must hold focus after Escape when the opener no longer exists, such as a removed row.
- `FOCUSABLE_SELECTOR` (internal) — links, enabled form controls and buttons, and elements with a `tabindex` other than `-1`.
- `ACTIVE_OVERLAY` (internal) — `.v-overlay--active`, the Vuetify element Tab must never leave.
- `READ_BY_POST` (internal) — regex `/\/search(?:\?|$)/`. POSTs to search endpoints are treated as reads and not counted as writes.

## Relationships
The three keyboard specs listed below call `expectDialogKeyboardPattern` for their own module's dialogs. This is inferred from the dependency graph; their code isn't shown here.
- `src/modules/inventory/tests/e2e/keyboard.cy.ts`
- `src/modules/orders/tests/e2e/keyboard.cy.ts`
- `src/modules/users/tests/e2e/keyboard.cy.ts`

## Notes
- The extra Tab press is deliberate: a trap that leaks only shows on the press after the last control.
- The "no writes" check treats any non-search `POST`, `PUT`, `PATCH` or `DELETE` made while the dialog is opened and dismissed as a failure. The search exemption exists because the stock board refreshes names through `/products/search` while a dialog is open.
- If the opener is gone after Escape and no `fallbackFocus` is supplied, the focus-return check is skipped.
- The helper depends on Vuetify's `.v-overlay--active` class and on an `apiUrl` Cypress environment value.
- The focusable count is taken once, after the dialog opens. Controls that appear later aren't counted.
