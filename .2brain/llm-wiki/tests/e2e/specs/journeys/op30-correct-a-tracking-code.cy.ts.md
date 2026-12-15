---
source: tests/e2e/specs/journeys/op30-correct-a-tracking-code.cy.ts
generated_at: 2026-12-14T14:15:07.967845+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/op30-correct-a-tracking-code.cy.ts

## Purpose
A Cypress end-to-end journey (OP30) covering partial shipping and tracking-code correction. A warehouse user starts a paid two-unit order and exercises the ship dialog: cancelling, invalid quantities, shipping one unit under a typo'd tracking code, correcting that code, and hitting a stale dialog when someone else ships the rest. It then delivers both parcels, corrects a delivered parcel's code, and checks that the buyer sees only the corrected code. The file declares `// requires-module: account, delivery, orders`.

## Key elements
- `TYPO`, `FIXED`, `SECOND`, `SECOND_FIXED`: the tracking codes used (the typo, its correction, the second parcel's code, and that code's correction after delivery).
- `FulfillmentLike` / `AuditListLike`: minimal local types for the fulfillment (fulfillment orders and shipments) and audit rows this test reads.
- `fulfillmentOf(orderId)`: helper that calls the admin API `GET /orders/:id/fulfillment-orders` and `GET /orders/:id/shipments`, then returns both lists. It throws if either read returns nothing.
- A single `it` in `describe('OP30 · …')`. `beforeEach` visits `/en`, restores state, then visits `/en` again. The `it` is split into steps:
  - Start the order and open the ship dialog.
  - Cancel: no shipment is written and the order status stays `processing`.
  - Quantities of 3 and then 0: `ship-lines-invalid` is shown and `ship-submit` is disabled.
  - Ship 1 unit with the typo: the order becomes `partially_fulfilled`, and a `delivery.shipment-shipped` email mentioning the typo and "more items will follow" arrives.
  - Correct the code: the save button stays disabled until the value changes. The shipment shows the new code, an `admin.shipment.tracking_edited` audit row appears, and a "tracking code of your shipment changed" email mentions the fixed code.
  - Stale dialog: the dialog is opened, the remaining item is shipped through the API, and submitting then shows `ship-items-error` while the dialog stays open and there are 2 shipments.
  - Mark both parcels delivered, then check that each still has a tracking input.
  - Correct the delivered second parcel through `PATCH /delivery/shipments/:id` as `warehouse`.
  - Log in as the buyer and check that every `shipment-tracking` element shows the corrected code and none contains the typo.

## Relationships
- `tests/support/e2e/steps.ts`: supplies `eventually`, used to poll the audit list until the tracking-edited action appears.
- `scripts/e2e/mail-filters.ts`: supplies `byTemplate`, which filters mail by the `delivery.shipment-shipped` template.
- `scripts/e2e/mail-message.ts`: supplies `mailMentions`, which checks mail bodies for the codes and the "more items will follow" text.

## Notes
- The timeline is deliberately not checked for the typo. It keeps what was true when the parcel left, so only the `shipment-tracking` elements are asserted.
- The stale-dialog step ships the rest through the admin API while the UI dialog is open. The second parcel therefore gets its code from the API, not from the dialog.
- The first correction is made through the UI. The delivered-parcel correction is made through the API as `warehouse`, and the test then checks the result with `fulfillmentOf`.
