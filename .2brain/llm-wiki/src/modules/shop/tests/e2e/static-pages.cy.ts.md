---
source: src/modules/shop/tests/e2e/static-pages.cy.ts
source_sha256: 7e2d73fecaa3b48e5590e46a251981e78a5740dd6c966e1457324e003af14366
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T12:44:52.629983+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/shop/tests/e2e/static-pages.cy.ts

## Purpose
Cypress end-to-end spec that runs against the real app. It checks that the shop's About page renders and that the cross-links between the prose pages work. The test ends on the legal notice and confirms it shows the operator's own name.

## Key elements
- `describe('Static pages')`: the only suite, with one test: `about renders and cross-links reach the other four`.
- The test walks a fixed click path:
  1. Visits `/en/about` and expects `#static-page-about`.
  2. Clicks the "FAQ" link and expects `#static-page-faq` and `[data-test=faq-entries]`.
  3. Clicks "Terms of service" and expects `#static-page-terms`.
  4. Clicks "Privacy" and expects `#static-page-privacy`.
  5. Clicks "Legal notice" and expects `#static-page-legal`.
- Operator name check: it reads `apiUrl` with `cy.env`, requests `${apiUrl}/config`, and takes `operator.legalName` from the response body. It then asserts that `[data-test=operator-identity]` contains that text.

## Relationships
The dependency graph lists no neighbors. The spec drives the running app only through the browser and one HTTP request. That request goes to the API's `/config` endpoint, whose base URL comes from the Cypress env value `apiUrl`.

## Notes
- Links are located by visible text (`cy.contains('a', ...)`), so changes to link labels will break the test.
- Each click is matched against the next page's root element ID (`#static-page-<name>`), so each step depends on the previous navigation having worked.
- The expected operator name is not hardcoded. The comment says it comes from the deployment's `NODE_LEGAL_NAME`, and the test reads it from `/config` at run time. The test therefore needs `apiUrl` configured and a reachable API.
- The test only visits the `/en` locale.
