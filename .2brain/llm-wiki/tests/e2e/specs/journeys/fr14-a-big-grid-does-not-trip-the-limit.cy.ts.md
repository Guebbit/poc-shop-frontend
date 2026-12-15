---
source: tests/e2e/specs/journeys/fr14-a-big-grid-does-not-trip-the-limit.cy.ts
source_sha256: 4c52aa716bf31d5403365a2ee07e03d63b470cfb6c7d82e60406ca0e7e28842b
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T14:03:44.347314+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/fr14-a-big-grid-does-not-trip-the-limit.cy.ts

## Purpose
A Cypress end-to-end journey (FR14) verifying that a large product grid does not exhaust the backend's per-minute rate limit. A signed-in shopper selects 50 products per page, pages through three pages and opens a product. The test asserts the whole visit costs exactly one `GET /wishlist` request and that no request anywhere is answered with HTTP 429. It guards against each product card's heart (wishlist toggle) issuing its own request instead of sharing one read.

## Key elements
- `// requires-module: products, wishlist`: header marker declaring the app modules this spec depends on.
- `PAGE_SIZE` (50): the number of cards expected on the largest page size.
- `describe('FR14 · …')` with a `beforeEach` that visits `/en` and then runs `cy.restore()`.
- The single `it`, which:
  - Registers a catch-all `cy.intercept('**')` that records the URL of any response with status 429 into a `refused` array.
  - Aliases `GET **/wishlist` as `@wishlist`.
  - Steps (via `cy.step`): log in as `user`, open `/en/products`, pick `50` in `[data-test=page-size]` and assert 50 `product-card` elements.
  - Clicks the pagination "next" button to reach pages 2 and 3, checking the active page and that cards are present.
  - Opens the first `product-card-link` and checks that `[data-test=wishlist-toggle]` exists.
  - Final assertions: `@wishlist.all` has length 1 and `refused` is an empty array.

## Relationships
No graph neighbors; the file has no recorded dependencies on other files in the dependency graph.

## Notes
- The rate limit itself is configured on the backend (`NODE_RATE_LIMIT_MAX`). The test checks only that the app doesn't spend the budget on answers it already has.
- The 429 check covers every route, not just the wishlist.
- `cy.get('@wishlist.all')` counts all matching requests, so a second wishlist read fails the test.
- The spec uses `cy.restore`, `cy.loginAs`, `cy.navigateTo`, `cy.pickOption` and `cy.step` without importing them, and it depends on `data-test` selectors and Vuetify pagination classes (`.v-pagination__next`, `.v-pagination__item--is-active`).
