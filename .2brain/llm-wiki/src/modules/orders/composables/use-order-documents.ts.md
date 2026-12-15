---
source: src/modules/orders/composables/use-order-documents.ts
generated_at: 2026-12-14T11:52:45.051064+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/orders/composables/use-order-documents.ts

## Purpose
A Vue composable that bundles an order's downloadable documents, the invoice and its credit notes. It works out which documents exist from the order's `actions` and the credit-note list. It runs the requests that fetch the PDFs and tracks loading and blocked state for each action. The page only renders what it returns.

## Key elements
- **`useOrderDocuments(currentOrder, targetId)`** is the only export. `currentOrder` is a `Ref<Order | OrderListItem | undefined>`. `targetId` is a getter for the routed order id. It returns the refs and handlers listed below.
- **`invoiceAvailable`** is a computed that is true when `currentOrder.actions.invoice === true`. It reads the server's flag instead of re-deriving it, so the UI doesn't offer a download the API would refuse with 404.
- **`invoiceLoading`** is a local flag for invoice requests. It is separate from the store's shared `loading`.
- **`invoiceError`** is the blocked-state message from `useBlockingError`. One state covers both invoice buttons.
- **`downloadInvoice()`** fetches the invoice PDF and passes it to `saveDownload`.
- **`viewInvoice()`** fetches the same PDF and opens it in a new tab through an object URL. The URL is revoked when the tab loads, or immediately if the popup was blocked.
- **`creditNotes`** is a `CreditNoteSummary[]` listing the order's credit notes, oldest first.
- **`creditNoteLoadingId`** is the id of the note being downloaded, so only that row spins. It is `undefined` when no download is running.
- **`creditNoteError`** is a separate blocked state for credit-note downloads.
- **`downloadCreditNote(note)`** fetches one note's PDF and saves it.

## Relationships
- **`src/infrastructure/http/download.ts`**: `saveDownload` writes the fetched blob to a file. It is used for both invoice and credit-note downloads.
- **`src/modules/orders/store.ts`**: `useOrdersStore()` supplies `fetchInvoice`, `fetchCreditNotes` and `fetchCreditNote`. It also supplies `documentsRevision`, which is watched.
- **`src/infrastructure/utils/logger.ts`, `src/modules/orders/index.ts` and `src/modules/orders/views/OrderTarget.vue`**: these are graph neighbors, but this file doesn't import or call any of them. `OrderTarget.vue` is presumably the page that renders the returned state. This file only describes itself as "the page" and doesn't name it.
- **`useBlockingError`** (imported from `@/infrastructure/utils/use-blocking-error.ts`, which is not among the listed neighbors) provides the `message`, `report` and `clear` triple. It is called twice, once for invoice errors and once for credit-note errors.

## Notes
- A watcher with `immediate: true` calls `loadCreditNotes` whenever any of these change:
  - the target id
  - `invoiceAvailable`
  - the order's `status`
  - the order's `paymentStatus`
  - `ordersStore.documentsRevision`
- The revision bump covers a correction that reissues the invoice after its response.
- A refund path writes the credit note after its response, which is why the reload follows the order's state. A click doesn't trigger it.
- `loadCreditNotes` clears the list when there is no id or no invoice, and also when the fetch fails. Credit-note list errors are swallowed silently, since the section is supplementary.
- Download errors are not swallowed. Each one goes to its own blocking-error state.
- `withInvoice` and `downloadCreditNote` both return early without doing anything when there is no id.
- Both also ignore an empty blob response.
- Each credit-note download is deliberately one note per click. The source says each download counts against the invoicing rate limit.
