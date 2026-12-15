---
source: tests/e2e/specs/journeys/sb1-clearing-one-bell-tab-keeps-the-other.cy.ts
source_sha256: a8e618c09cddfb20729f748a3b5d2e7b9587ae4745b0d28f5208a6d182076e97
context_sha256: 2c47d075d0992d9e2899e7ed481b68232bb45fac513a7edc297e898fb37d83a8
generated_at: 2026-12-14T14:20:45.700904+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/sb1-clearing-one-bell-tab-keeps-the-other.cy.ts

## Purpose
A Cypress end-to-end journey (SB1) proving that "Clear all" on one notification-bell tab empties only that tab, and that a reload confirms the server agrees. A staff member (the admin) holds one message on the "Mine" tab (a pulled product left their cart) and one on the "Work" tab (a customer opened a task). The spec declares `requires-module: account, cart, notifications, products, tasks`.

## Key elements
- **Selector constants**: `BELL`, `PANEL`, `CART_MESSAGE` ("Removed from your cart"), and `TAB(name)` for the `mine`/`work` tab buttons.
- **`WORK_ROW(taskId)`**: selects the notification's `notification-target-link` whose link target ends in `/tasks/<taskId>` (an `href$` match). The link tells this spec's work notice apart from other contact messages that share the same text.
- **`SUBJECT`**: the task subject unique to this spec ("SB1 a question about the cats").
- **`openedTaskId()`**: calls `GET /tasks?text=...` as admin, filters by exact subject, asserts exactly one match, and returns its id.
- **`holdOneOnEachTab()`**: the shared setup. It logs in as admin and adds an in-stock product to the cart via the API. It then has the editor delete that product, so the cart message appears. A customer (`user`) then opens a task through `POST /tasks`. Finally it opens the bell, checks that both tabs exist and hold their message, and resolves `{ productId, taskId }`.
- **Test 1, "clearing Mine leaves the work notice"**: clears Mine and expects the empty state. After a reload, Mine is still empty and the `WORK_ROW` for the task is still present.
- **Test 2, "clearing Work leaves the cart message"**: clears Work. The Work tab then disappears and the cart message stays, both before and after a reload.

## Relationships
The listed neighbor, `src/modules/cart/tests/guest-cart.property.spec.ts`, is a cart module test. This file does not import it or call it directly. The only visible link is the cart domain: this spec drives the cart through the `/cart/items` API.

The spec also uses custom Cypress commands and REST endpoints (`/cart/items`, `/products/:id` DELETE, `/products/:id/restore`, `/tasks`). They are defined outside this file and are not among its graph neighbors.

## Notes
- The editor and customer act through the API as the cause. The admin's bell is the subject under test. The cart is filled by API rather than through the UI, because staff see the product table, not the storefront cards.
- The task is opened by a different actor than the admin, because an actor never hears their own act.
- "Clear all" on Work empties the whole tab, seeded notices included. That is why the tabs disappear, rather than only this spec's notice.
- Each test restores the product at the end (`POST /products/:id/restore`) to leave the shop as found. `beforeEach` also resets state between two visits to `/en`.
