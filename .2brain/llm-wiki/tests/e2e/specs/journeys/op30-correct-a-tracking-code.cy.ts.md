---
source: tests/e2e/specs/journeys/op30-correct-a-tracking-code.cy.ts
source_sha256: 0834362860c6b1af0eedaf041fd20934bb55fc45b54d9cd06d90f2866621edb5
context_sha256: 2005bfd44ba21b74d75809dd077d671c3a7762dc0964821f08822ce4a14ad40e
generated_at: 2026-12-19T12:07:06.554896+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/op30-correct-a-tracking-code.cy.ts

## Purpose
A Cypress end-to-end journey (OP30) covering partial shipment and tracking-code correction. A warehouse user starts a paid two-unit order and exercises the ship dialog: cancel, invalid quantities, shipping one unit under a typo'd tracking code, correcting that code, and handling a stale dialog when the rest ships elsewhere. After both parcels are delivered, it checks that tracking controls remain and that a delivered parcel's code can still be corrected. Finally it confirms the buyer sees only the corrected code. The file declares `// requires-module: account, delivery, orders`.

## Key elements
- **`TYPO`, `FIXED`, `SECOND`, `SECOND_FIXED`**: the tracking codes used (`TRK-OP3O`, `TRK-OP30`, `TRK-OP30-B`, `TRK-OP30-C`).
- **`FulfillmentLike` / `AuditListLike`**: minimal local types for the fulfillment orders, shipments and audit rows the test reads.
- **`fulfillmentOf(orderId)`**: helper that calls the admin API for `/orders/:id/fulfillment-orders` and `/orders/:id/shipments`. It returns both as one object and throws if either read returns nothing.
- **The single `it` in `describe('OP30 …')`**: the whole story, split into `cy.step` stages:
  - Start the order as `warehouse`.
  - Cancel the dialog and assert no shipment was written and the status is still `processing`.
  - Enter quantity 3, then 0, and assert `ship-lines-invalid` shows and `ship-submit` is disabled.
  - Ship 1 unit with `TYPO`. Assert "Partly shipped", one shipment row, `partially_fulfilled`, and an email matched by the `delivery.shipment-shipped` template that mentions the typo and "more items will follow".
  - Correct the code to `FIXED`. Assert the save button is disabled until the value changes, the API holds the new code, an `admin.shipment.tracking_edited` audit row exists (polled with `eventually`), and the buyer gets a "tracking code of your shipment changed" email.
  - With the dialog open, ship the remainder via the admin API, then submit. Assert an error shows, the dialog stays open and there are 2 shipments.
  - Mark both parcels delivered, then assert two tracking inputs remain.
  - PATCH the delivered second shipment to `SECOND_FIXED` as `warehouse`.
  - Log in as `user` and assert order-page tracking shows `FIXED` and never `TYPO`.

## Relationships
- `tests/support/e2e/steps.ts`: provides `eventually`, used to poll the audit list.
- `scripts/e2e/mail-filters.ts`: provides `byTemplate`, used to match the shipped email by its template name.
- `scripts/e2e/mail-message.ts`: provides `mailMentions`, which checks mail bodies for the tracking codes and phrases.
- It also relies on custom Cypress commands defined elsewhere (`restore`, `subjectId`, `loginAs`, `logout`, `apiAs`, `accountOf`, `emailTo`, `step`).

## Notes
- The seeded `order.paid` subject is restored in `beforeEach` (`cy.restore()` between two `/en` visits).
- The final typo check covers only `shipment-tracking` elements, not the timeline. A comment says the timeline keeps what was true when the parcel left.
- The second shipment is created and corrected through the API, not the UI.
