---
source: tests/e2e/specs/journeys/op25-hold-release.cy.ts
source_sha256: 46f18a19b85aee33cf3b59b8cfb2d36fe6bb77de57dc3e2ec99195de26c23090
context_sha256: 4588c466eb8a10f64ef73534979c8579f2c2259481d267928daf77059d6f7479
generated_at: 2026-12-14T14:14:12.593053+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/op25-hold-release.cy.ts

## Purpose
Cypress end-to-end journey "OP25" covering how staff release a fulfillment hold on an order group and put it on hold again. It checks the admin's order card (status, reason, available buttons), the hold dialog, the API's `fulfillmentStatus`, the buyer-facing email, the order timeline, and what the buyer can and cannot see. It requires the modules `account`, `delivery` and `orders` (per the `requires-module` header).

## Key elements
- `describe('OP25 · Hold a group back, then let it go')`: a single `it` that runs the whole story on the seeded order `order.onHold`. `beforeEach` visits `/en`, restores state, then visits `/en` again.
- `BUYER_MESSAGE`: the text staff enter as the optional message for the buyer ("Is the flat number right?"). It is later searched for in the email.
- `OrderLike` and `FulfillmentLike`: minimal local interfaces. They type the API responses (`fulfillmentStatus`, and `items[].id`).
- The story runs in this order:
  1. The admin sees "On hold" and the "High risk" reason, with no ship or hold button. The API reports `on_hold`.
  2. Release: the status becomes "Not shipped yet", the ship button appears, and the API no longer reports `on_hold`.
  3. Hold again: the submit button is disabled until a reason is chosen, and exactly 3 reasons are offered. The test picks "Incorrect address" and adds a note and the buyer message. The card then shows the reason and note, and has no ship button.
  4. The buyer is emailed (subject containing "check the delivery address", body matched with `mailMentions`).
  5. Cancel in the hold dialog writes nothing.
  6. Stale dialog: while the dialog is open, a direct `POST /delivery/fulfillment-orders/{id}/hold` with reason `other` holds the group. Submitting then shows `hold-error` and the dialog stays open.
  7. The timeline shows `fulfillment_held` and `fulfillment_released` entries marked staff-only.
  8. As the buyer: the timeline exists, but the staff note, the staff reason, and the held and released rows are all absent. A `data-notice="delayed"` notice containing "held back for a moment" is shown.

## Relationships
- Imports `mailMentions` from `scripts/e2e/mail-message.ts`. It is used as the predicate when waiting for the buyer's email, to confirm that the email mentions the shop's message.

## Notes
- The module doc says only three staff reasons are offered. `awaiting_stock` belongs to the stock itself and is never offered. The buttons come from the card's own actions, so the screen holds no rule of its own.
- The stale-dialog step uses the first item's id from `/orders/{id}/fulfillment-orders`, and falls back to an empty string if there is none.
- The test relies on project-defined Cypress custom commands (such as login, restore and API helpers) that are not defined in this file.
- Selectors rely on `data-test` attributes and the `role=listbox`/`option` roles.
