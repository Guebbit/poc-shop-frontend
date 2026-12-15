---
source: tests/e2e/specs/journeys/op10-editors-product-cradle-to-grave.cy.ts
source_sha256: 0d0dee2d66e7bbf6a5e0f9f2a3441a6567df774b5e08be9da0a4317b1dc3aa9a
context_sha256: 8962b51e2f00a5513a690aa856a94325c399e1e75638f9b8eabc05b559409f7c
generated_at: 2026-12-14T14:10:18.256548+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/op10-editors-product-cradle-to-grave.cy.ts

## Purpose
Cypress end-to-end "journey" spec (scenario OP10) that follows an editor's product through its whole lifecycle: creation in English and Italian, then retirement in four steps (deactivate, soft-delete, restore, hard-delete). It also checks that a past order holding a hard-deleted product still renders, and that the opening stock count is reserved for the administrator. It requires the modules `account`, `locales`, `orders` and `products`.

## Key elements
- `unique()`: returns a per-run unique string (`Date.now()` plus a random number) so parallel specs on one backend don't collide.
- `ProductLike`, `AuditRowLike`, `MovementLike`: minimal local interfaces for the API response slices the tests read (product id; audit action/actorRole/metadata.permission; stock movement reason/onHandDelta).
- `guestStatusOf(id)`: queries `/products/:id` through the `guestApi` Cypress task with no auth and yields the HTTP status without failing on a 404.
- Test 1, "create in two languages, then deactivate, delete, restore and erase it":
  - The editor fills the create form: EN title, price, weight, tax class "reduced", category, tag, an IT translation tab, and an image fixture.
  - Verifies that the edit form round-trips the fields.
  - Verifies that a guest sees the product in `/en` and `/it` and in `/products/facets`.
  - Unchecks `product-active-field`, then asserts a guest gets 404 while the editor still lists it.
  - Soft-deletes it (guest gets 404), restores it via the "Deleted only" filter, and confirms the editor can read it again.
  - Hard-deletes it and asserts it is gone for the editor list and for guests.
  - Finally, an admin opens the seeded `order.productDeleted` order and checks `order-number` exists.
- Test 2, "the opening count is the stock room's":
  - The editor's create form has no `product-on-hand-field`.
  - Editor and manager `POST /inventory/levels/:productId/receive` is refused with 403 `FORBIDDEN`, using `loginDevice` and `refusedWith`.
  - The admin's form shows the field. Entering 3 yields exactly one movement `['receive', 3]` in `/inventory/movements`.
  - Via `eventually`, the audit log (`/audit?pageSize=100`) contains a `security.forbidden` row for role `editor` with permission `create:StockMovement`.

## Relationships
- `tests/support/e2e/steps.ts`: provides `eventually` (polling an assertion on API data) and `refusedWith` (asserts a request is refused with a given status and error code).
- `tests/support/e2e/harness.ts`: provides `loginDevice(persona)`, which returns a device used for the direct stock-receive calls.

## Notes
- The publish switch is the form's `product-active-field`. On live, guest reads are cached for an hour and every product write invalidates the cache, so the guest steps prove that invalidation.
- Before deactivating, the test waits for the weight field to be populated. Saving before the form loads would send an empty price.
- `beforeEach` visits `/en`, calls `cy.restore()`, then visits `/en` again.
- Seeded subjects used are `order.productDeleted` and `product.rich`.
