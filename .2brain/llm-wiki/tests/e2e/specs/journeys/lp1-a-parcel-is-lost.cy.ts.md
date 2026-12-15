---
source: tests/e2e/specs/journeys/lp1-a-parcel-is-lost.cy.ts
source_sha256: e2ec49ede68f80605534238ed1cdc7d1c540e7f498be44db090cd421931b0034
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T14:09:31.669357+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/lp1-a-parcel-is-lost.cy.ts

## Purpose
A Cypress end-to-end "journey" spec for the story "LP1 · A parcel is lost". It covers the warehouse reporting a shipped parcel as lost (with an internal note and a buyer-facing message), what the warehouse and buyer then see, and the two ways the order can end: the units are shipped again, or the buyer takes the refund. It declares `// requires-module: account, delivery, orders`.

## Key elements
- `OrderLike` – minimal interface (`status: string`) for the slice of an order the test reads through the API.
- `MESSAGE` / `NOTE` – constants for the buyer-visible message and the colleague-only note typed into the report form.
- Test 1, *reopens the units on the same order, ships again, and tells the buyer without the note*:
  - The warehouse opens the report-lost dialog and checks the submit button is disabled until the form is filled. It picks the reason "Lost by the carrier", types the note and message, and submits.
  - The shipment status reads "Lost in transit", the message and note are shown, and `open-ship` is back. The API reports the order as `processing`.
  - The buyer sees the message but no note, and has no report-lost button.
  - The warehouse ships the same units again and the order status returns to `shipped`.
- Test 2, *settles the order as canceled, not delivered, when the buyer takes the refund*:
  - The warehouse reports the parcel lost with a reason only (no note or message).
  - The buyer uses the cancel-remainder flow (open, then confirm).
  - The buyer's API view of the order has status `canceled` and no `withdrawUntil`.
  - The timeline has a `canceled` entry containing "Lost in transit, refunded" and no `delivered` entry.

## Relationships
No graph neighbors; the file is self-contained and imports nothing.

## Notes
- `beforeEach` visits `/en`, calls `cy.restore()`, then visits `/en` again. This resets state before each test.
- The spec uses custom Cypress commands that are not defined in this file (`cy.restore`, `cy.subjectId`, `cy.step`, `cy.loginAs`, `cy.switchUser`, `cy.apiAs`). It also relies on seeded data: an `order.shipped` subject and the `warehouse` and `user` roles.
- Both tests start from the `order.shipped` subject, so they depend on that fixture being a single-parcel shipped order. Test 2 says "the only parcel".
- Elements are selected by `data-test` attributes. The reason dropdown is chosen by `[role=listbox] [role=option]` text.
- The assertions are written to separate the note (staff-only) from the message (buyer-visible) and to show that a lost-then-refunded order ends as canceled rather than delivered.
