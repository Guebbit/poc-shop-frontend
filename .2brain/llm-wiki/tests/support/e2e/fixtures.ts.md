---
source: tests/support/e2e/fixtures.ts
source_sha256: bffffd1eff1f335f3f089996ff0202c78df7976dc57bb6a21aa102376b972497
context_sha256: b9ad46888c32a6a5b2b5ddc64d90dde4060a94ebcb231261bdc67eacd4a735b5
generated_at: 2026-12-14T14:26:34.966231+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/support/e2e/fixtures.ts

## Purpose
Cypress custom commands that let e2e specs reach demo-dataset subjects by *property* (a named guarantee, a role, or a freshly created row) rather than by hard-coded id or title. Specs run against whichever backend the profile supplies, and ids and titles are that backend's private choice, so this file offers three routes: ask the backend which row fills a guarantee, find a person by role, or create a row for the spec.

## Key elements
- **Commands declared on `Cypress.Chainable`** (via `declare global`):
  - `subjectProduct(name)` fetches the public-API row behind a `product.*` guarantee. Only buyable guarantees work, since the endpoint is public.
  - `publicProducts()` returns every product an anonymous visitor may see, for derived counts and facet-chip assertions.
  - `subjectOrder(name)` returns the order behind an `order.*` guarantee, read as the owner.
  - `filterByNarrowestCategoryOf(name)` clicks the category chip for the category of that product with the fewest visible products. Run it on `/en/products` after the list has loaded. It yields the product cards once the list has narrowed.
  - `showEveryFacet('categories' | 'tags')` opens a facet group on the products list. A group with no button, or one already open, is left alone.
  - `accountInRole(role)` yields `{id, email}` for the seeded login, obtained by calling `GET /account` with that account's own credentials.
  - `createProduct(overrides?)`, `softDeleteProduct(id)` and `deactivateProduct(product)` create a product as admin and hide it by soft-delete or deactivation. They suit specs that test visibility rules.
  - `apiAs(role, method, path, body?)` makes one authenticated API call from Node and yields the envelope's `data`, or `null` for a body-less answer. It is for arranging state before the page opens.
  - `createWebhookSubscription`, `mintApiKey`, `createNote` and `seedNoteTranslations(id, titles)` create fixtures for modules that have no seeded demo data.
- **Structural types** `ProductLike`, `OrderLike`, `WebhookSubscriptionLike`, `NoteLike` and `ApiKeyLike` describe only the fields these commands read.
- `PUBLIC_PAGE_SIZE = 100` is the contract's maximum page size. `publicProducts()` walks pages rather than assuming one request covers the catalogue.
- `CypressWithRunnableState` is a minimal type for Cypress's internal `state('runnable')`, used to get a per-test-unique id.

## Relationships
- `tests/support/e2e/scenario.ts`: imports `seedAccount`. The file's header also says this module is where the backend is asked which row fills a named guarantee.
- `tests/support/scenario-description.ts`: imports the `E2ERole` type, used by `accountInRole` and `apiAs`.
- `tests/support/stub.ts`: imports `asStub`, the repo's sanctioned seam for accessing Cypress's undocumented `state()` API.
- `tests/support/e2e/integrator.ts`: imports `sinkEndpoint`.
- `tests/support/e2e/e2e.ts`: no usage is visible in the shown portion of the file.

## Notes
- The `*Like` interfaces are structural on purpose. `tsconfig.cypress.json` is a composite project that does not claim `contracts/`, so types can't be imported from `@api`.
- `subjectProduct` and `publicProducts` use the public endpoint, so hidden products can't be fetched through them.
- `GET /notes` lists only the caller's own rows, which is why `createNote` makes a note rather than looking one up.
- Prefer creating a row and hiding it over a pre-hidden fixture when testing visibility rules. The creation route tests the transition, where a pre-hidden fixture only tests a tableau.
