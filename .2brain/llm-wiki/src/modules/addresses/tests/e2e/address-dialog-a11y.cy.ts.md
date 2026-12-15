---
source: src/modules/addresses/tests/e2e/address-dialog-a11y.cy.ts
source_sha256: 43cf36c4b51a626e965b3197a11980e53949bc5eb2762be2faf5a91d83668eb1
context_sha256: 2473776f334c6f3b64d1401fee95b6da8f7f8ff5a162cec4dbcb4a0961fd4521
generated_at: 2026-12-14T10:40:53.966707+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/addresses/tests/e2e/address-dialog-a11y.cy.ts

## Purpose
Cypress end-to-end spec that runs an accessibility sweep on the address dialog. The addresses module has no routed page of its own, so its single auditable state is the dialog opened over the profile page, and this file declares that state. The sweep logic itself lives elsewhere.

## Key elements
- `sweepA11y('addresses — signed in', [...], 'user')`: the only call in the file. It registers the sweep suite under the label `addresses — signed in`. The final argument `'user'` is passed as-is. The file does not say what it controls, though the suite name suggests a signed-in user.
- State definition `profile, address dialog open`:
  - `route`: `/en/profile`
  - `prepare`: clicks `[data-test=address-add]`, then asserts `[data-test=address-dialog]` is visible.
  - The inline comment says the dialog is a modal named by its title, with focus inside it, over a page that must be hidden from the reader while it is up.

## Relationships
- Imports `sweepA11y` from `tests/support/e2e/a11y-sweep.ts`. That file holds the mechanism. This file only supplies the suite name, the list of states (name, route, `prepare` hook) and the final argument.

## Notes
- It selects elements via `data-test` attributes (`address-add`, `address-dialog`), so those must stay in the UI markup.
- The route is hardcoded to the `en` locale.
