---
source: tests/e2e/specs/sitemap-addresses.cy.ts
source_sha256: 6214e1dc2a9675a19425b1c1ad3ef2e728c35ab713eb69a6a38ba87e0e8f8db9
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T14:23:14.558326+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/sitemap-addresses.cy.ts

## Purpose
A Cypress end-to-end spec, gated by the `// requires-module: products` header, that checks every address the backend's sitemap lists opens a real page of this app. Each page must render a `main` element, must not land on an `/error/` path, and must not carry a `<meta name="robots">` tag. It catches a frontend route that was renamed while the backend's page list or product link template still points at the old name.

## Key elements
- `PRODUCT_PAGE_LIMIT` (6): caps how many product pages are visited, since each is a full page load and one products file can hold 50,000.
- `pathsOf(xml)`: extracts every `<loc>` from a sitemap document, reduces each to its URL pathname (the origin is dropped) and removes duplicates.
- `expectIndexablePage(path)`: visits the path, then asserts that `main` exists, the final pathname does not contain `/error/`, and `meta[name="robots"]` is absent from `<head>`.
- `describe('The sitemap')` with one test, "lists only addresses that open a real, indexable page":
  - Gets `apiUrl` from `cy.env`.
  - Requests `/sitemap/pages-1.xml`, asserts the list includes `/en`, and visits every path.
  - Requests `/sitemap/index.xml` and finds the first file whose address contains `/sitemap/products-`. If none exists, it returns without further checks.
  - Otherwise fetches that products file and visits up to `PRODUCT_PAGE_LIMIT` of its paths.

## Relationships
No graph neighbors. It runs against the backend's sitemap endpoints, reached through the `apiUrl` Cypress environment value, and against the frontend app under test.

## Notes
- Only the path of each `<loc>` is used. The origin comes from the backend's `NODE_FRONTEND_URL`, which may differ from the origin of the current run.
- The `/en` assertion guards against the page list being empty by accident.
- Only the first products file named in the index is checked, and only its first six unique paths.
- A catalogue with no public products has no products file, so the product part is skipped.
