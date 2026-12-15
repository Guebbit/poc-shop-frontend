---
source: tests/e2e/specs/journeys/fr24-double-press-the-money-buttons.cy.ts
source_sha256: 4184e908e4dbdae28df2505e1ca87e0ead1495a805b1cbf3378664b5611d6bfb
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T14:05:57.428579+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/fr24-double-press-the-money-buttons.cy.ts

## Purpose
A Cypress end-to-end journey (FR24) that double-presses controls which move money or stock, using a synchronous `dblclick`, the strictest form of a double press. For each control it asserts that the server shows exactly one effect, that at most one confirmation dialog appears and none follows the answer, and that no error alert is shown. The operation request may be sent once, or twice under the same `Idempotency-Key`. The file declares `// requires-module: orders, payments, returns`.

## Key elements
- `PressRow` (interface): describes one control to press. Fields:
  - `name`: the test title.
  - `persona`: `user`, `admin` or `warehouse`.
  - `subject`: the order fixture to open.
  - `page(orderId)`: the page to visit.
  - `prepare?`: optional setup, such as opening or filling a dialog.
  - `trigger`: the selector to press.
  - `operation`: the `cy.intercept` pattern for the request.
  - `confirms`: whether a confirmation dialog follows.
  - `effect(orderId)`: reads the server state.
  - `done`: the value `effect` must return.
- `statusOf(persona, orderId)`: reads the order's `status` through `cy.apiAs` (`GET /orders/:id`).
- `refundState(orderId)`: reads the order's payments as admin and returns `'refunded'` if `amountRefunded === amount` on the first payment, otherwise `'open'`.
- `ROWS`: six cases.
  - Customer cancel (confirms, ends `canceled`).
  - Operator cancel-and-refund (ends `canceled`).
  - Operator refund-only (ends `refunded`).
  - Warehouse ship (`prepare` starts the order, opens the ship form and types a tracking code; ends `shipped`).
  - Operator record-offline-transfer (`prepare` types a reference; ends `paid`).
  - Customer withdrawal (confirms, `POST **/returns`, ends `canceled`).
- `Seen`: collects the `idempotency-key` header of each intercepted request.
- `describe` block: generates one `it` per row. `beforeEach` visits `/en`, calls `cy.restore()`, then visits `/en` again.

## Relationships
No graph neighbors; the file has no imports. It relies on Cypress custom commands and on the app's `data-test` selectors, none of which it defines.

## Notes
- Per-test flow:
  1. Resolve the order id, log in, visit the page, and run `prepare`.
  2. Register an intercept on `POST row.operation` that records the key and continues the request.
  3. `dblclick` the trigger once it is not disabled.
  4. If `confirms`, expect exactly one `[data-test=app-dialog]`, then `dblclick` `[data-test=app-dialog-confirm]`.
  5. Wait 1000 ms, then expect no dialog. The fixed wait is deliberate and carries an eslint-disable, because nothing signals that no second dialog is coming.
- Final assertions:
  - No element matches the error selectors `order-edit-actions-error`, `withdraw-error` or `record-offline-payment-error`.
  - `row.effect` equals `row.done`.
  - The number of requests sent is 1 or 2. If it is 2, both keys must be equal.
- To add a control, append a `PressRow` to `ROWS`.
