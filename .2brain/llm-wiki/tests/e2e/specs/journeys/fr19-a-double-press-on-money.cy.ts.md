---
source: tests/e2e/specs/journeys/fr19-a-double-press-on-money.cy.ts
source_sha256: 61496728943e6e00ab1aa192cfeac879f201d51f2d67d8ae5008fb5d3379b28b
context_sha256: fa94525369c4369e29e33a068cea6a8ca56221a1a6f59f3ffeca31726dc84bed
generated_at: 2026-12-14T14:04:38.699320+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/fr19-a-double-press-on-money.cy.ts

## Purpose
A Cypress end-to-end journey spec for requirement FR19: double-pressing a destructive or money-moving control on a slow connection must produce exactly one effect (one cancellation, one withdrawal, one shipment). Every write's response is delayed 1.5 s so the "in flight" state is observable, then the control (and its confirmation dialog) is `.dblclick()`ed. No card is used, so no payment-provider budget is spent. The file header declares `requires-module: account, delivery, orders, returns`.

## Key elements
- `WRITE_DELAY_MS` (1500): how long each write's response is held back.
- `TRACKING_CODE` (`FR19-TRACK-001`): the code the warehouse persona types when shipping.
- `OrderState`: the `{ id, status }` shape the specs read from an order.
- `orderNow(orderId)`: fetches `GET /orders/:id` via `cy.apiAs('user', ...)` and throws if no order is returned.
- `holdAndRecordWrites()`: uses `cy.intercept` on POST/PUT/PATCH/DELETE under `apiUrl`. It delays each response and pushes `METHOD url` into a returned array. `/search` POSTs are treated as reads and not counted.
- `pressTwiceAndConfirmTwice(trigger)`: double-clicks the trigger, then asserts that at most one `[data-test=app-dialog]` is visible. It then double-clicks `[data-test=app-dialog-confirm]` and asserts the dialog closes with no replacement.
- The `describe` block runs three cases:
  1. A customer double-presses cancel (`order-cancel`) on `order.paid`. The order ends `canceled`, `order-cancel-error` is absent, and exactly one write was sent.
  2. A customer double-presses withdraw (`withdraw-button`) on `order.paid`. The assertions are the same, using `withdraw-error`.
  3. A warehouse member double-presses ship (`ship-submit`) on `order.paidExpress`, after `mark-started`, `open-ship` and typing the tracking code. The dialog disappears, exactly one `shipment-tracking` element shows the code, and one write was sent.

## Relationships
- Imports `eventually` from `tests/support/e2e/steps.ts` and uses it to poll `orderNow` until the status is `canceled`.

## Notes
- `beforeEach` visits `/en`, calls `cy.restore()`, then visits `/en` again, so each case starts from restored state.
- `holdAndRecordWrites` returns its array synchronously, but it is filled later as requests happen. Assertions therefore read it inside `cy.then(...)`.
- `.dblclick()` is synthetic and synchronous, the strictest form (as in FR1). The "one write" check relies on the control being disabled while its request is in flight.
- The ship case asserts the write count and the single tracking element, but does not read the order back through the API.
- The file also relies on custom Cypress commands (`cy.apiAs`, `cy.loginAs`, `cy.subjectId`, `cy.restore`, `cy.step`) that are not defined here.
