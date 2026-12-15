---
source: src/modules/inventory/tests/e2e/actions.cy.ts
source_sha256: 42cf83d4bf8da0058d9f3aa9cf675f6e6cb7e333c36c1e4116113eef2701875d
context_sha256: 9e6cbfaae948277c920706cdffc6af58642077b053a7f25b755f85b0d8cbd1d2
generated_at: 2026-12-14T11:18:32.165346+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/inventory/tests/e2e/actions.cy.ts

## Purpose
Cypress e2e spec for the inventory module's action scenarios, declared as a table and executed by the shared `actionTable` runner. It covers two things. The first is empty states for three list screens. The second is error recovery for the stock receipt and stock adjustment forms: the form stays open and keeps the typed values, and a retry succeeds.

## Key elements
- `emptyPage`: a schema-shaped empty paged response (`items: []`, page 1, pageSize 10, zero totals). The empty-state rows use it as their stubbed body.
- `pickInStockProduct(field)`: a helper that gets the `product.inStock` subject product via `cy.subjectProduct`. It types the title into the `[data-test=<field>]` autocomplete input and clicks the matching option in the listbox. The selector excludes `input[type=hidden]` because Vuetify 4.3 renders a hidden input per selected value ahead of the search box.
- `actionTable('inventory', [...])`: the call that registers five admin-persona rows:
  - **Empty rows** (`kind: 'empty'`). Each stubs a GET list read with `emptyPage` and checks the body against a Zod schema (`ListStockMovementsResponse`, `ListPreorderLevelsResponse` or `ListPreorderFulfillmentOrdersResponse`). Each expects `.v-empty-state` copy and no `[data-test=list-row]` rows.
    - Ledger: `/en/inventory`, intercepting `/inventory/movements`.
    - Preorder products: `/en/sales/preorders`, intercepting `/inventory/preorders`.
    - Preorder orders: `/en/sales/preorders?tab=orders`, intercepting `/delivery/fulfillment-orders`.
  - **Form rows** (`kind: 'form'`) on `/en/inventory`:
    - Stock receipt: intercepts `POST /inventory/levels/{productId}/receive`, alert `receipt-error`, message "The receipt failed", control `receipt-submit`.
    - Stock adjustment: intercepts `POST /inventory/levels/{productId}/adjust`, alert `adjust-error`, message "The adjustment failed", control `adjust-submit`.
    - Both form rows have a `prepare` step that unchecks `levels-low-only`, picks an in-stock product, and fills quantity/delta and note. Both have a `trigger` step that clicks submit.

## Relationships
- Depends on `tests/support/e2e/action-table.ts` for `actionTable`. That runner consumes the row fields used here: `name`, `persona`, `route`, `intercept`, `kind`, `emptyBody`, `emptySchema`, `empty`, `prepare`, `trigger`, `alert`, `message`, `valuesNotCompared`, `control`.

## Notes
- Both form rows set `valuesNotCompared` with the reason "the product autocomplete rewrites its search text once a product is chosen". The runner therefore skips comparing the typed values after the failure for those rows.
- The `levels-low-only` filter is unchecked with `{ force: true }` before the product is chosen. I take this to be so the in-stock product appears on the list, but the file doesn't say.
- The receipt and adjustment rows share the `/en/inventory` route with the ledger empty-state row.
- `cy.subjectProduct` is a custom Cypress command used by `pickInStockProduct` and is not defined in this file.
