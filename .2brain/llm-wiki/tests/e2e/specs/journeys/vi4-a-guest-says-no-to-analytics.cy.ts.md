---
source: tests/e2e/specs/journeys/vi4-a-guest-says-no-to-analytics.cy.ts
source_sha256: e3208f44b672359957324eac6ca314c671ce20dbc2484a73dc99d6acd1734df1
context_sha256: 34a4ec13ade2fb71cfeac4ba79d19a96fa0694233ef4cc55007c291cc8607bca
generated_at: 2026-12-14T14:21:47.860305+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/vi4-a-guest-says-no-to-analytics.cy.ts

## Purpose
Cypress end-to-end journey "VI4 · A guest says no to analytics". A first-time visitor declines the consent banner. The test checks that the choice survives a reload, that no Umami tag loads, and that every catalogue request carries `Analytics-Consent: false`, so the backend drops its own events for that visitor. In a fresh session the same visitor accepts. The tag then loads, requests carry `true`, and the browser sends its own `products_searched` events to Umami, which are counted against the searches the page actually made.

## Key elements
- `TRACKER` — selector `script[data-website-id]`, the tag Umami's loader injects.
- `Phase` (`'declined' | 'accepted'`) — which half of the story a request belongs to.
- `Sent` — one `products_searched` the browser posted to Umami, tagged with its phase.
- `Seen` — one catalogue request (phase, `kind`: `search` | `list` | `view`, and the consent header value).
- `CONSENT_HEADER` — `analytics-consent`, the header read from intercepted requests.
- `RUN` — `Date.now()` string embedded in search texts, so no earlier run's cache can answer them. Only searches containing `RUN` are classed as `search`; other search POSTs are `list`.
- `browse(phase, product, seen)` — visits `/en/products`, types a phase-and-run-specific search into `[data-test=filter-text] input`, waits until the `seen` array holds that search, then opens a product page (resolved via `cy.subjectId(product)`) and waits for `@view`.
- `searchesOf(seen)` — number of accepted-phase searches the page made.
- The single `it`:
  - It registers three intercepts: `@search` (POST `**/products/search`), `@view` (GET product by 24-hex id, `resourceType: 'xhr'`) and `@umamiSend` (POST `**/api/send`, recording `products_searched` events only).
  - It snapshots Umami event counts with `eventCounts`.
  - It runs the steps: the banner shows and no tag loads; decline, reload, and no banner or tag; browse as a decliner with `product.inStock`, asserting no sends and every request having consent `'false'`; clear cookies and storage; accept; browse as a consenter with `product.rich`, asserting the tag exists and every request has consent `'true'`.
  - It checks that the browser sends exactly `searchesOf(seen)` events. Then `waitForEvent` waits for the Umami count to reach the baseline plus that number, and the delta from `eventCounts` must equal `searchesOf(seen)`.

## Relationships
- Imports `eventCounts`, `waitForEvent` and `withUmami` from `tests/support/e2e/umami.ts`. `withUmami` gives a session for reading Umami on the live profile. `eventCounts(session, since)` reads event counts and `waitForEvent` polls until a named event reaches a target count.

## Notes
- Requires the `products` module (`// requires-module: products`).
- It only runs on the consent build. If `[data-test=analytics-consent-banner]` is absent after the reset, `beforeEach` calls `this.skip()`, as `consent.cy.ts` does.
- `beforeEach` clears cookies and local storage because the global hook had answered "denied" for every spec. This makes the visitor a first-timer again.
- The Umami checks sit inside `withUmami`. On the demo profile `script.js` never loads, so the header and the tag presence are the only evidence there.
- The assertions use counts taken from the page's own intercepted requests, not hard-coded numbers. The declined half must produce zero sends.
- `since` is set 60 seconds before the test starts, as the window for Umami event queries.
- The `view` intercept restricts to `xhr` because the product page's own document URL ends the same way as the API route.
- The spec also relies on custom Cypress commands (`cy.restore`, `cy.subjectId`, `cy.step`) that are defined elsewhere, not in this file.
