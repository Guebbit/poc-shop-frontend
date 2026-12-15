---
source: tests/e2e/specs/journeys/bo3-notify-me-when-it-is-back.cy.ts
source_sha256: 252a4d272701b8833301fc82bb8466151efa85eed0d4aa3edcdce53fa2ce730c
context_sha256: fa94525369c4369e29e33a068cea6a8ca56221a1a6f59f3ffeca31726dc84bed
generated_at: 2026-12-14T13:53:45.261314+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/bo3-notify-me-when-it-is-back.cy.ts

## Purpose
A Cypress end-to-end journey spec, "BO3 · Notify me when it is back". A signed-in shopper asks to be notified about a sold-out product and the button changes to "You'll be told". The shelf is then restocked and the stock-alert sweep runs. The shopper should get one mail linking to the product and one inbox row, and the request should be gone afterwards. The header says it was written against the live pages but not yet run in a browser, so selectors may need adjusting on the first run. It requires the modules `account`, `inventory`, `products` and `stock-alerts`.

## Key elements
- `unique()`: returns a timestamp-plus-random string. It makes product titles unique per run so two specs on one backend don't collide.
- `InboxLike`: a minimal type for the part of the `/notifications` response the test reads (`items[].code`).
- `describe('BO3 · Notify me when it is back')`: the single suite. Its `beforeEach` visits `/en`, calls `cy.restore()`, then visits `/en` again.
- The one test, "is told once, by mail and in the inbox, when the product is restocked". Its steps are:
  1. The `editor` creates a product through `POST /products` with a price and no stock.
  2. The `user` logs in, opens `/en/products/{id}` and clicks `[data-test=notify-me]`. The button text changes from "Notify me" to "You'll be told".
  3. The `admin` receives 3 units through `POST /inventory/levels/{id}/receive`.
  4. `cy.runJob('sweep-stock-alerts')` pulls the sweep.
  5. `cy.accountOf('user')` gives the shopper's email. `cy.emailTo` waits for a mail whose subject includes "is back", and the test asserts the mail body contains `/products/{id}`.
  6. `eventually` polls `GET /notifications` until an item with code `shop-tasks.stock-alert` appears.
  7. The test visits `/en/stock-alerts` and asserts no `[data-test=stock-alert-row]` exists.

## Relationships
- Imports `eventually` from `tests/support/e2e/steps.ts` to poll the inbox API until the predicate holds. This is the only dependency-graph neighbor.

## Notes
- `cy.skipUnlessDemo()` skips the test outside the demo profile. The sweep is triggered with the demo's job lever, which the live profile doesn't offer. In production the sweep runs every five minutes.
- The mail assertion falls back from `mail.text` to `mail.lines.join('\n')`.
- The roles used are `editor`, `admin` and `user`.
- The file calls custom Cypress commands (`cy.restore`, `cy.step`, `cy.apiAs`, `cy.loginAs`, `cy.runJob`, `cy.accountOf`, `cy.emailTo`) without defining or importing them.
