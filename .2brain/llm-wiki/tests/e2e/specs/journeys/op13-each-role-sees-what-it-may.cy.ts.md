---
source: tests/e2e/specs/journeys/op13-each-role-sees-what-it-may.cy.ts
source_sha256: 1fa273264a72a4bb3dbc5dc2817c9d866b67c246fa0db9a889a62df824c078d2
context_sha256: fa94525369c4369e29e33a068cea6a8ca56221a1a6f59f3ffeca31726dc84bed
generated_at: 2026-12-14T14:10:59.984105+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/op13-each-role-sees-what-it-may.cy.ts

## Purpose
Cypress end-to-end journey (tagged `@smoke`) that checks the UI enforces role-based access for four actors: guest, editor, moderator and customer. For each, it visits the administration menu, product screens, order screens and direct URLs they shouldn't reach, and asserts they are let through or turned back to Home. The role definitions live in the backend's authorization roles rules (`contracts/authorization-keys.generated.yaml`). This test only verifies the UI honours them. It requires the modules `account, locales, observability, orders, products, users`.

## Key elements
- `ordersShown(path = '/en/orders')`: local helper. It intercepts `POST **/orders/search`, visits the path, waits for the response, then yields the number of `[data-test=list-row]` elements. Pass `/en/sales/orders` for the staff list.
- `describe('OP13 · …')`: the suite. Its `beforeEach` visits `/en`, calls `cy.restore()`, then visits `/en` again.
- Single `it`, split by `cy.step(...)` into four role sections:
  - **Guest**:
    - `/en/profile`, `/en/orders` and `/en/wishlist` all show `#login-page`.
    - `/en/cart` is open and shows the browser-kept guest cart with no checkout button.
    - The product page has add-to-cart enabled and no wishlist toggle.
  - **Editor** (`cy.loginAs('editor')`):
    - The admin menu includes `/en/locales` but not `/en/users`, `/en/audit` or `/en/inventory`.
    - Product list and detail show create, edit and go-to-edit controls.
    - Their own orders list is empty (0 rows).
    - `/en/sales/orders`, `/en/users` and `/en/inventory` turn them back.
  - **Moderator** (`cy.switchUser('moderator')`):
    - The admin menu includes `/en/users` but not `/en/audit` or `/en/locales`.
    - `#users-list-page` loads, and the staff orders list has more than one row.
    - They see product cards but no create-product or go-to-edit.
    - They can shop: add-to-cart and the pinned Cart are present.
    - Opening `order.paid` for edit shows `#order-edit-page` and a refund-only button.
    - `/en/locales` and `/en/audit` turn them back.
  - **Customer** (`cy.switchUser('user')`):
    - No `admin-menu`, but `user-menu` exists.
    - No go-to-edit on products or on their own order.
    - Order edit URL and `/en/users` turn them back.

## Relationships
Imports `adminMenuLinks` and `isTurnedBack` from `tests/support/e2e/steps.ts`.
- `adminMenuLinks()` yields the admin menu's links, which the test asserts against.
- `isTurnedBack(path)` asserts that visiting a path sends the role back to Home.

## Notes
- The editor case is deliberate. Orders and Returns appear in the account menu for every signed-in user, but show an editor only their own orders, which here is none.
- Seeded fixtures are resolved via `cy.subjectId('product.rich')` and `cy.subjectId('order.paid')`.
- Roles are changed within one test run with `loginAs` and then `switchUser`, so the sections depend on running in order.
