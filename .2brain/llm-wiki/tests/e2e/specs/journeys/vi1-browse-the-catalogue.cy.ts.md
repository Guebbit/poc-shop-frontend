---
source: tests/e2e/specs/journeys/vi1-browse-the-catalogue.cy.ts
source_sha256: 4c4fe6cf955057a4d04e8513e433b4a869c254f8691b624f0e1ec216fbe370df
context_sha256: 222352738f82baf32ab80c00ce6bcb8f7732aaa480ba1fd8d3812ec309952cbd
generated_at: 2026-12-14T14:21:02.066177+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/vi1-browse-the-catalogue.cy.ts

## Purpose
A Cypress end-to-end journey (VI1) in which a guest browses the product catalogue. The guest filters by tag and price band, sorts, changes page size and pages forward. They then reload, navigate away and Back, and open the copied URL in a fresh visit. Finally they Reset and search for nonsense to reach the empty state. Expectations are computed from the public product list (`cy.publicProducts`) rather than hardcoded names, tags or prices, so the test survives seed growth. The URL is treated as the view's state and is checked after each step. The file is tagged `// requires-module: products`.

## Key elements
- `DEFAULT_PAGE_SIZE` (10) / `LARGE_PAGE_SIZE` (25): the storefront's starting page size and the second option of the page-size select.
- `Listed`: the slice of a product the test reads (`title`, `price`, optional `tags`).
- `pickTag(products)`: picks the most-populated tag carried by at least 4 products but not all of them, and returns it with the products that carry it. It asserts that such a tag exists.
- `shownPrices()` / `shownTitles()`: read the visible cards' prices (converted to cents) and titles, in screen order.
- `chooseOption(select, position)`: opens a `v-select` and clicks its nth overlay list item, because the options have no `data-test` and their wording is copy.
- `settled()`: waits for the `@catalogue` request, then for the grid to stop being `aria-busy`.
- The `describe` block has a `beforeEach` that visits `/en`, calls `cy.restore()`, intercepts `POST **/products/search` as `@catalogue`, loads `/en/products`, and waits for the first load.
- A single `it` runs the whole story:
  - Tag chip filter.
  - Price band: the min/max are the second-lowest and second-highest prices in the tag. The test asserts that the band cuts something and is non-empty.
  - Card availability and login hints.
  - Image load or placeholder.
  - Sort by price descending (`sort=-price`), then by name (`sort=title`).
  - URL carries the view, and reload restores it.
  - Product click then Back.
  - Fresh visit of the shared URL.
  - Reset, which clears the filters and the query string.
  - Page size 25 (`pageSize=25`) and next page (`page=2`) with no overlap in titles.
  - Nonsense text search, which shows `products-empty`.

## Relationships
- `cents` is imported from `tests/support/e2e/steps.ts` and parses card price text into integer cents in `shownPrices`.
- `scripts/e2e/cents.ts` is a graph neighbour, but this file does not reference it directly.

## Notes
- The test also calls custom Cypress commands (`cy.step`, `cy.restore`, `cy.publicProducts`, `cy.showEveryFacet`) that are not imported or defined in this file.
- Price comparisons use cents (`Math.round(Number(price) * 100)`) to avoid float errors. The price inputs are typed as `low / 100` and `high / 100`.
- The tag chip is matched by the label `"<tag> (<count>)"`, so it depends on the facet count equalling the number of products that carry the tag.
- The sort select's option order is assumed to be [newest, price up, price down, name A-Z, name Z-A].
- The Reset button is found by its visible text `Reset`, within `#products-list-page`.
- The paging step requires the catalogue to hold more than 25 products and asserts this.
