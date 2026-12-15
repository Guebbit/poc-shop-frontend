---
source: tests/e2e/specs/journeys/cu34-what-my-timeline-says.cy.ts
source_sha256: 22e9d899dc618860038f92ce8ef0467e72b651eb30b7c062cbc60eb061141332
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T14:00:10.902800+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/cu34-what-my-timeline-says.cy.ts

## Purpose
A Cypress end-to-end journey (CU34, "What my timeline says") that checks the server decides who may see which order timeline entries. A customer sees only buyer-facing rows with no actor. Staff also see staff-only rows, which are marked "hidden from the buyer" and show who acted. The story uses the seeded order `order.onHold`, which is held for a risk check. The file declares `// requires-module: account, delivery, orders, payments`.

## Key elements
- `EntryLike`: the slice of a timeline entry the test reads (`type`, optional `actor`).
- `STAFF_ONLY`: the staff-only entry types watched for, `fulfillment_held` and `fulfillment_released`.
- `REFUND`: the goodwill refund amount the admin gives (`5`).
- `beforeEach`: visits `/en`, calls `cy.restore()`, then visits `/en` again.
- The single test, "the customer reads the buyer rows only, staff read them all, and acting again keeps it so", runs these steps:
  1. As `user`, the order page shows `created`, `paid` and `processing` entries. It shows no `STAFF_ONLY` entries, no `order-timeline-staff-only` marker and no `order-timeline-actor`.
  2. `GET /orders/{id}/timeline` as `user` returns a non-empty `items` list. The list contains no `STAFF_ONLY` types, and no entry has an `actor` property.
  3. After `cy.switchUser('admin')`, the `fulfillment_held` entry exists and contains both the staff-only marker and the actor element.
  4. The admin clicks `[data-test=release]`, and a `fulfillment_released` entry appears. The admin then opens `/en/orders/{id}/edit`, enters the refund amount, clicks `button-refund-only`, and sees "Payment refunded. The order status is unchanged."
  5. Back as `user`, a `refund_issued` entry is visible. The hold and release entries, the staff-only marker and the actor are still absent.

## Relationships
No graph neighbors. The file is self-contained in the dependency graph: it imports nothing and is not linked to other files. At runtime it relies on Cypress custom commands, a seeded order and `data-test` attributes in the order and edit pages. None of these are defined in this file.

## Notes
- Staff-only entries stay hidden after staff act again (release and refund), so the test covers filtering that happens after state changes.
- The API check asserts that `actor` is absent as a property, not merely empty.
