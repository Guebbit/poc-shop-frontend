---
source: tests/e2e/specs/journeys/vi2-find-your-way-around.cy.ts
source_sha256: 9663edd797b8233e629c4f7380a2db8aaeb1de4abaf2a2b4eb24c3a1c123e434
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T14:21:14.827869+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/vi2-find-your-way-around.cy.ts

## Purpose
A Cypress end-to-end journey ("VI2 · Find your way around") that follows an anonymous guest moving around the shop: nav and logo links, footer prose pages, FAQ-to-contact, About-to-catalogue, theme persistence, locale fallbacks, a 404 page, and a pulled product. Links are taken by `href` or `data-test` rather than label, and each landing is asserted by the page's own element id. Its final step guards a bug fix: a product the API reports as gone used to leave the product page stuck on its loading placeholders.

## Key elements
- `// requires-module: tasks, products, shop`: header comment declaring the modules the spec needs.
- `STATIC_PAGES`: const tuple of `[slug, anchor id]` pairs for the footer's prose pages (`about`, `faq`, `terms`, `privacy`, `legal`), e.g. `#static-page-about`.
- `describe('VI2 · Find your way around')`: one suite. Its `beforeEach` visits `/en`, calls `cy.restore()`, then visits `/en` again.
- A single `it` that runs in labelled `cy.step` stages:
  1. Home link and logo (`header a[href="/en"]:has(img)`) lead to `#home-page`, after visiting products and contact via `cy.navigateTo`.
  2. Each footer link reaches its prose page, checking both the id and `location.pathname`.
  3. The FAQ's `[data-test=faq-contact] a` leads to `#contact-page`. `/en/about` then leads on to `/en/products`.
  4. `[data-test=theme-toggle]` switches to `.v-theme--dark`, and the theme survives `cy.reload()`.
  5. `/xx/products` and `/products` both end up at `/en/products`.
  6. `/en/no-such-page` shows `#error-page` at `/en/error/404/error-page.not-found`. Its Home button (`#error-page a[href="/en"]`) returns to `#home-page`.
  7. A soft-deleted product, resolved by `cy.subjectId('product.softDeleted')`, shows the same 404 page, and `#product-target` does not exist.

## Relationships
None. The file has no graph neighbors and imports nothing. It is a standalone spec.

## Notes
- The spec calls custom Cypress commands (`cy.restore`, `cy.step`, `cy.navigateTo`, `cy.subjectId`) and uses a seeded subject named `product.softDeleted`. This file does not show where they are defined.
- Locale handling is tested at both ends: an unsupported locale (`/xx/...`) and a missing locale (`/products`) must both resolve to `/en/products`.
- The 404 route is `/en/error/404/error-page.not-found`. The same page and URL serve both an unknown route and a missing product.
