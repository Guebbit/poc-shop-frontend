---
source: src/modules/products/tests/e2e/products.visual.cy.ts
source_sha256: 6f86ac4c7c9eb0d1f034245cee8c163d3c51468a46eadc679d05955910634d11
context_sha256: 1dc013d72030c971afe80bf9cc359259eb0933741b0c49fe4960d8397bf25e10
generated_at: 2026-12-14T12:23:40.296762+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/products/tests/e2e/products.visual.cy.ts

## Purpose
Declares the screens covered by the products module's visual-regression sweep. It holds only the list of screens. The sweep mechanism lives in `tests/support/e2e/visual-sweep.ts`. The suite is not part of `npm run complete`. Run it with `npm run test:e2e:visual`. Re-record baselines with `npm run test:e2e:visual:update`, and only after looking at the diff image.

## Key elements
- `sweepVisual('products', [...])`: the only call in the file. It registers the products screens with the sweep helper.
- `products-list` (desktop, phone, tablet): route `/en/products`, ready when `#products-list-page` exists. A comment notes that filters stack above the grid on a phone, while the tablet keeps the grid wide.
- `products-list` (phone, dark theme): the same route and ready selector, with `theme: 'dark'`.
- `product` (desktop, phone): the route is a function that builds `/en/products/${id}` from a seeded subject id. Ready when `#product-target` exists. A comment describes this as the storefront's main page, reached through a seeded guarantee rather than a literal id.

## Relationships
- Imports `sweepVisual` from `tests/support/e2e/visual-sweep.ts`. That helper takes the module name and the screen entries (`name`, `route`, `readySelector`, `viewports`, optional `theme`) and runs the sweep.

## Notes
- A `route` can be a plain string or a function that returns a Cypress chain resolving to a path.
- The same `name` (`products-list`) is used for two entries, with different viewports and theme. The dark entry covers only the phone viewport.
