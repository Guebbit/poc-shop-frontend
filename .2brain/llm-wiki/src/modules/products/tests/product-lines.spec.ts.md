---
source: src/modules/products/tests/product-lines.spec.ts
source_sha256: 4d54e307b15684e09c6a35d1b34fa99ebebd550a5b0505e4f439c27ce45dc38c
context_sha256: e55ccf8fbce6634008fb4bcd14a0b2cca5f109f8573b8da3bd6f232686dd2f35
generated_at: 2026-12-14T12:28:46.025304+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/products/tests/product-lines.spec.ts

## Purpose
Vitest spec for the join a cart or wishlist needs for lines that carry only product ids. It checks that `fetchProductsByIds` on the products store batches ids into few `POST /products/search` calls and stores records where the product page reads them. It also checks that `useProductLines` gives each line a title that is never the raw id, plus the right availability label. `@api` is mocked at its `searchProducts` boundary.

## Key elements
- **`answerWithVisibleIds`**: mock implementation of `searchProducts`. It returns one contract-shaped product per requested id, titled `Title of <id>`, price `1.00`, EUR, with `NO_PRODUCT_ACTIONS`.
  - Ids starting with `gone` are omitted, which simulates products the caller can't see.
  - Ids starting with `off-sale` are returned with `purchasable: false`.
- **`beforeEach`**: sets a fresh Pinia, resets the mock, re-installs `answerWithVisibleIds`, and loads the `en` locale.
- **`describe('fetchProductsByIds')`**:
  - Duplicate ids are de-duplicated into a single request, with `pageSize` equal to the batch size.
  - More than 100 ids are split into requests of 100 and 50.
  - Records land in `store.products`.
  - A record already held is still re-fetched, so a cart shows current prices.
- **`renderNothing` / `mountLines`**: mounts a template-less probe component so `useProductLines()` runs inside a real `setup` with the `i18n` plugin. It returns the composable's readers.
- **`describe('useProductLines')`** covers:
  - `titleOf` and `productOf` for loaded products, and "No longer available" for products the shopper can't see.
  - `lineLabel` wording:
    - "Only N available"
    - "Sold out"
    - "Not available right now" for off-sale products, decided from product details rather than the server's availability word
    - "Preorder", with "· ships <date>" when `availabilityDate` is known
    - "Backorder · ships by <date>"
    - "Backorder · ships within 30 days"
    - "No longer available" for hidden products
  - `isRemoved` once a read has settled.
  - A later read that no longer returns a product drops its record, so it reads as removed.
  - An aborted read (like a language switch) or a failed read (`Error('offline')`) keeps existing records.
  - `loadProducts([])` sends no request.

## Relationships
- Tests `useProductLines` from `../composables/use-product-lines` and `useProductsStore` from `../store`.
- Uses `wireModulesIntoCore` from `tests/support/unit/wire-modules.ts`, `asStub` from `tests/support/stub`, and `contractResponse` from `tests/support/unit/orval-fixture-schema.ts`. `contractResponse` builds responses against the `SearchProductsResponse` schema.
- The e2e journey `cu18-the-wishlist-from-both-doors.cy.ts` is a graph neighbor. This file contains no direct reference to it.

## Notes
- `@/modules/shop` is partially mocked so `backorderPromiseDays` is `ref(30)`. This is where the "within 30 days" wording comes from.
- `wireModulesIntoCore()` is called at module level, between the two `vi.mock` calls.
- Tests return promises instead of using `async`/`await`.
- The page-size and meta values in fixtures follow the search contract. The 100-id cap is asserted by the split test.
