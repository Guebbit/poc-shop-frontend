---
source: tests/e2e/specs/journeys/fr15-a-deploy-lands-mid-session.cy.ts
source_sha256: 2f991f27f5e8a6d106e5e8c4204224ef5565e67ad742a3555ceb8499e2768a46
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T14:03:56.785129+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/fr15-a-deploy-lands-mid-session.cy.ts

## Purpose
A Cypress end-to-end journey (FR15) covering what happens when a deploy lands while a signed-in customer has the shop open. The old build's page chunks are gone, so opening the cart fails to load its lazy chunk. The test verifies the tab recovers by reloading once to the same address, and that if the chunk is still missing after that one reload, it shows the error page rather than reloading forever.

## Key elements
- `CART_CHUNK` (`**/assets/Cart-*.js`): glob for the cart route's hashed Vite chunk, which the test makes answer 404.
- `CART_PAGE` (`**/en/cart`): glob for the cart's document address; requests to it count as reloads.
- `beforeEach`: visits `/en`, calls `cy.restore()`, logs in with `cy.loginAs('user')`, revisits `/en` and waits for `#home-page`.
- Single `it` with two phases:
  1. **Recovery:** the chunk intercept replies 404 while `chunkIsGone` is true. The first document request for the cart page counts a reload and flips `chunkIsGone` to false (if `reloadFindsTheNewBuild`). After `cy.goToCart()`, it expects `#cart-page`, pathname `/en/cart`, no `#error-page`, and exactly 1 reload.
  2. **Broken build:** resets the flags (`chunkIsGone = true`, `reloadFindsTheNewBuild = false`, `reloads = 0`), clears session storage, revisits `/en`, calls `cy.goToCart()`, and expects a visible `#error-page`, no `#cart-page`, and exactly 1 reload.
- `cy.step(...)`: labels each phase of the journey.

## Relationships
None: the file has no graph neighbors and imports nothing.

## Notes
- The file header declares `// requires-module: account, cart`.
- Needs a production build, because Vite's preload error does not fire under `vite dev`. Every e2e run serves `build:e2e` output, so both the demo and live profiles qualify.
- Retries are counted as document requests for the cart address, not chunk requests, because browsers also preload chunks, so one failed attempt can mean several requests for the same file.
- The app is a single-page app, so once it is running, a document request for `/en/cart` only happens on a reload.
- `cy.clearAllSessionStorage()` simulates a new tab session between the two phases. The test does not say how the app remembers its one reload attempt, though the reset suggests that state is in session storage.
- The cart route is open to guests, but this journey deliberately runs as the signed-in customer.
