---
source: tests/e2e/specs/journeys/op47-a-wrong-invoice-address-is-corrected.cy.ts
source_sha256: 8238301d88923b553fa7d19df61855952d0000182362fc24e95f7c60dc959ccb
context_sha256: fa94525369c4369e29e33a068cea6a8ca56221a1a6f59f3ffeca31726dc84bed
generated_at: 2026-12-14T14:18:40.321291+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/op47-a-wrong-invoice-address-is-corrected.cy.ts

## Purpose
A Cypress end-to-end journey (OP47) covering the correction of a wrong invoice address. A walk-in customer paid cash and was invoiced with no buyer. The shop manager then fills in the billing address on the order's edit page. The test checks that the original invoice is cancelled by a credit note, a new invoice is issued to the corrected buyer, no money moves, and the order timeline records it all in order. It also shows that the manager's `update:Order` permission reaches the documents, even though the admin made the sale.

## Key elements
- `// requires-module:` header: declares the modules needed (account, delivery, inventory, orders, payments, products).
- `STREET`: the street typed into the form and later asserted (`'Via Corretta 42'`).
- `TimelineLike`, `OrderLike`, `CreditNotesLike`: minimal local interfaces for the API responses the test reads.
- The single `it(...)` runs the whole story in `cy.step` stages:
  1. Admin creates a product and makes a cash counter sale. The test then waits for the `invoice_issued` timeline entry, saves the first invoice number as `@firstInvoice`, checks there are 0 credit notes, and saves the order's `totalPrice` as `@invoiced`.
  2. The manager fills the billing-address form (`data-test=billing-address-*`) on `/en/orders/:id/edit`. The country is chosen by typing into the virtual `v-select` and pressing Escape. The manager then submits.
  3. The test polls until the order's `billingAddress.street` matches, and checks the status is still `delivered`.
  4. It checks that exactly one credit note exists and that its `grandTotal` equals the invoiced total.
  5. It polls the timeline for `invoice_corrected`. The timeline must contain `billing_corrected` and `invoice_corrected`, and still only one `invoice_issued`. The reissued number, saved as `@secondInvoice`, must differ from the first.
  6. On the order page, it checks the billing address, one credit-note row containing "invoice corrected", the timeline entries, and the text "Cancelled by credit note".
  7. It clicks download-invoice and intercepts `GET **/orders/*/invoice`. The test expects a 200 and a `content-disposition` that names `invoice-<second>.pdf`, not the first.

## Relationships
- Imports `counterSale`, `creditNotesOf` and `eventually` from `tests/support/e2e/steps.ts`. `counterSale` creates the paid and invoiced order. `creditNotesOf` reads the order's credit notes. `eventually` polls an API read until a predicate holds.

## Notes
- The test also uses Cypress custom commands (`cy.restore`, `cy.createProduct`, `cy.loginAs`, `cy.switchUser`, `cy.apiAs`, `cy.step`) that are not defined in this file.
- The credit note and new invoice are produced asynchronously "off the request", so assertions poll with `eventually` instead of reading once.
- Credit notes and the new invoice are documents shown on the order page, not timeline rows. A single `invoice_corrected` timeline row names the whole correction.
- There is no invoice list in the UI, so the download header is how the test identifies the live invoice. The street printed on the PDF is left to the backend's tests.
- `beforeEach` visits `/en`, calls `cy.restore()`, then visits `/en` again.
