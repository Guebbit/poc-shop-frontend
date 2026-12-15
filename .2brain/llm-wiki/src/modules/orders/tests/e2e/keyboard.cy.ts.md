---
source: src/modules/orders/tests/e2e/keyboard.cy.ts
source_sha256: ae6d573fb63b9d777df752473892133d4a2687aa0a39c2ee7d019d1e01f2beac
context_sha256: 448c1fc805167aeea2f0a17e4211af1ede0cb501c8bb3b02b5663c0e6cf453c8
generated_at: 2026-12-14T11:57:13.948651+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/orders/tests/e2e/keyboard.cy.ts

## Purpose
Cypress end-to-end spec that checks the keyboard behavior of the dialogs on the order page. These dialogs are hosted for the delivery module. It follows the WAI-ARIA modal Dialog pattern:
- Focus moves into the dialog on open.
- Tab stays inside the dialog.
- Escape closes it without writing.
- Focus returns to the opener.

The warehouse account is the one that works the delivery dialogs.

## Key elements
- **`describe('order-page delivery dialogs by keyboard')`** logs in as `warehouse`. It has two tests:
  - **Ship dialog:** opens `order.paidExpress`, clicks `[data-test=mark-started]`, waits for `[data-test=open-ship]` to exist, then checks the pattern with opener `[data-test=open-ship]` and the `[data-test=ship-submit]` selector.
  - **Hold dialog:** opens `order.paidExpress` and checks the pattern with opener `[data-test=open-hold]` and the `[data-test=hold-dialog]` selector.
- **`describe('order-page returns dialogs by keyboard')`** logs in as `user`. It has one test:
  - **Cancel-the-rest dialog:** opens `order.partiallyFulfilled` and checks the pattern with opener `[data-test=cancel-remainder-open]` and the `[data-test=cancel-remainder-dialog]` selector.
- Each `beforeEach` runs `cy.visit('/en')`, then `cy.restore()`, then `cy.loginAs(...)`.
- Each test resolves an order id with `cy.subjectId(...)` and visits `/en/orders/<id>`.

## Relationships
- Imports `expectDialogKeyboardPattern` from `tests/support/e2e/dialog-keyboard`. All assertions go through it. This file only handles setup (login, restoring state, navigating to the order) and passes in two selectors: the opener and a second selector inside the dialog.

## Notes
- The second argument to `expectDialogKeyboardPattern` differs by case. It is `ship-submit` for the ship dialog and the dialog element itself (`hold-dialog`, `cancel-remainder-dialog`) for the other two. What the helper does with it isn't visible here.
- The ship test first clicks `mark-started`. The hold and cancel-remainder tests open their dialogs directly.
- The returns dialog is exercised as `user`, not `warehouse`.
- `cy.restore`, `cy.loginAs` and `cy.subjectId` are custom Cypress commands used here but defined elsewhere, not in this file.
