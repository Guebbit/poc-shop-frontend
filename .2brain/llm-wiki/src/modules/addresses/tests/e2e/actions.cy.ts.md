---
source: src/modules/addresses/tests/e2e/actions.cy.ts
source_sha256: 5e511e89af7e504e3b36b1eb0f2a053e929f36a7077cd1c6159ca18bb5e7daa7
context_sha256: 9e6cbfaae948277c920706cdffc6af58642077b053a7f25b755f85b0d8cbd1d2
generated_at: 2026-12-14T10:40:31.470286+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/addresses/tests/e2e/actions.cy.ts

## Purpose
Cypress e2e spec covering the address book's failure paths. It feeds two case definitions into the shared `actionTable` runner. For each case, the control is pressed while its request is answered with a server fault. The page must show the error alert and keep what the user typed. Once the stub is removed, the action must work again on retry.

## Key elements
- `actionTable('addresses', [...])`: the only call in the file. It registers the group `addresses` with two cases.
- **Removal case** (`kind: 'row'`):
  - Route `/en/profile`, persona `user`.
  - The trigger clicks the first `[data-test=address-remove]`, then `[data-test=app-dialog-confirm]`.
  - It intercepts `DELETE **/account/addresses/*` (operation `/account/addresses/{addressId}`).
  - Expected alert is `address-row-action-error` with message "The removal failed".
  - `listed: '[data-test=address-item]'` is the selector for the address rows that must stay listed.
- **Save case** (`kind: 'dialog'`):
  - Route `/en/profile`, persona `user`.
  - `prepare` opens the add dialog (`address-add`). It fills five inputs (`Studio`, `Gino Pino`, `Via dei Coralli 12`, `00184`, `Roma`) in order, waiting for each input to be enabled and clearing it first. It then types `Italy` into `address-country` and picks the first option from the Vuetify overlay list.
  - The trigger clicks `address-save`.
  - It intercepts `POST **/account/addresses` (operation `/account/addresses`).
  - Expected alert is `address-save-error` with message "The save failed".
  - `dialog` is `[data-test=address-dialog]` and `control` is `[data-test=address-save]`.

## Relationships
- Imports `actionTable` from `tests/support/e2e/action-table.ts`. That runner owns the fail, assert and retry flow. This file supplies only the case data: persona, route, `prepare` and `trigger` callbacks, `intercept` details, `kind`, alert and message, and selectors.

## Notes
- `valuesNotCompared` on the save case gives the reason the country field is excluded from the "kept what was typed" check. The country autocomplete clears its search text once a country is chosen.
- The `intercept.operation` strings are API path templates. `url` is the glob that is actually matched.
- `prepare` is only used by the dialog case. The removal case goes straight to `trigger`.
