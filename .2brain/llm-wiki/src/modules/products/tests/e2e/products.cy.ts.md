---
source: src/modules/products/tests/e2e/products.cy.ts
source_sha256: 67f4353994509901e4cf759aa1b5d93c175e894d5b3f4df417fc50f8667b58f8
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T12:23:30.768865+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/products/tests/e2e/products.cy.ts

## Purpose
Cypress end-to-end spec for the products list and product detail screens. It runs in a real browser against the seeded backend and checks what anonymous visitors, shoppers and admins see and can do.

## Key elements
- `PAGE_ONE_SIZE` (10): the list's default page size. Tests that compare against the API catalogue only check this first page.
- `describe('Products')`: the root suite. Its `beforeEach` visits `/en` and calls `cy.restore()`.
- `describe('Products list')`: visits `/en/products` and waits for at least one `[data-test=product-card]`. Its cases cover:
  - **Page basics:** the `#products-list-page` element and the "Products list" `h1`.
  - **Visibility rules:** soft-deleted and inactive products are hidden from anonymous visitors. These are two separate tests, one per filter. Each creates a product, confirms it is visible, hides it, then confirms it is gone. Admins still see both kinds of hidden product, as `[data-test=list-row]` rows.
  - **Public list matches the API:** the number of cards equals `min(publicProducts.length, PAGE_ONE_SIZE)`.
  - **Title and price pairing:** found by title via `cy.contains`, not by row index.
  - **Create button:** `[data-test=create-product]` is absent for anonymous visitors. After `loginAs('admin')` it is present, and clicking it goes to `/products/create`.
  - **Non-admin view:** a card grid with a `product-card-link` and no table or staff actions (edit, delete, hard-delete).
  - **Admin view:** each row has view, edit, delete and hard-delete actions.
  - **Price sort:** the sort select's "Price: low to high" option adds `sort=price` to the URL, and the displayed prices are ascending.
  - **Locale search:** a word that exists only in a product's Italian translation finds that product from `/it/products`.
  - **Navigation:** clicking a card link goes to the `href` read from that link, and `#product-target` appears.
- `describe('Product detail')`: `beforeEach` loads a subject via `cy.subjectProduct('product.rich')` and visits `/en/products/:id`. Cases check that `#product-target` and an `h1` exist, that the title, price and description show, and that a "Go to products list" link exists.
- Custom commands used: `cy.restore`, `cy.createProduct`, `cy.softDeleteProduct`, `cy.deactivateProduct`, `cy.publicProducts`, `cy.loginAs`, `cy.subjectProduct`.

## Relationships
The file has no dependency-graph neighbours. It imports nothing and relies on Cypress custom commands and `data-test` attributes defined elsewhere. Those commands are not visible in this file.

## Notes
- Visibility tests are written as transitions (create, see, hide, not see). A pre-hidden fixture could not tell a working filter from a row that was never there.
- `deletedAt` and `active` are tested separately so a failure shows which filter broke.
- Tests avoid row-index assumptions because seeded rows can share a `createdAt` millisecond, which makes ordering unreliable. Elements are matched by title, or the link target is read from the clicked link.
- The detail suite uses the `product.rich` role so the description and price are guaranteed to exist. Expectations come from the API record rather than hard-coded values.
- The sort test relies on server-side sorting across the whole catalogue. It parses prices by stripping non-numeric characters and turning `,` into `.`.
- Locale search creates unique `Date.now()`-suffixed words to avoid collisions between runs.
