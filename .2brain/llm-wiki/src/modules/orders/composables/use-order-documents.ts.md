---
source: src/modules/orders/composables/use-order-documents.ts
generated_at: 2026-12-19T11:33:01.007073+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/orders/composables/use-order-documents.ts

## Purpose
A Vue composable that bundles an order's downloadable documents (the invoice and its credit notes) into one API. It works out which documents exist, makes the requests that fetch the PDFs, and tracks loading and blocked state for each action. The page only renders what it returns.

## Key elements
- `useOrderDocuments(currentOrder, targetId)` is the only export. `currentOrder` is a `Ref<Order | OrderListItem | undefined>`. `targetId` is a getter for the routed order id.
- `invoiceAvailable` is a computed that is true only when `currentOrder.actions.invoice === true`. It trusts the server's flag and does not re-derive the state.
- `invoiceLoading` is a ref for in-flight invoice requests. It is separate from the store's shared `loading`.
- `invoiceError` is the blocked state shared by both invoice buttons. It comes from `useBlockingError`.
- `withInvoice(action)` is internal. It fetches the invoice blob and passes it to `action`. A missing id or an empty response is a no-op, and a failure is reported through the invoice error.
- `downloadInvoice` calls `withInvoice(saveDownload)`.
- `viewInvoice` opens the invoice in a new tab through an object URL. The URL is revoked when the tab loads, or immediately if the popup was blocked.
- `creditNotes` is a ref holding a `CreditNoteSummary[]`, oldest first.
- `loadCreditNotes` is internal. It refetches the list only when an id exists and the invoice is available. Otherwise, or on any fetch failure, it sets the list to empty.
- `creditNoteLoadingId` is the id of the note being downloaded, so only that row spins.
- `creditNoteError` is the credit-note download's blocked state, separate from the invoice's.
- `downloadCreditNote(note)` fetches one note's PDF and saves it.

## Relationships
- `src/modules/orders/store.ts`: uses `useOrdersStore()` for `fetchInvoice`, `fetchCreditNotes` and `fetchCreditNote`. It also reads the store's `documentsRevision` so the note list reloads after an invoice correction.
- `src/infrastructure/http/download.ts`: `saveDownload(blob)` triggers the file download for both invoice and credit-note PDFs.
- `src/modules/orders/views/OrderTarget.vue`: the page that consumes the returned state and actions and renders them.
- `src/modules/orders/index.ts` and `src/infrastructure/utils/logger.ts` are graph neighbors. This file shows no direct use of either.
- The file also imports `useBlockingError` from `@/infrastructure/utils/use-blocking-error.ts`, which supplies the `message`, `report` and `clear` helpers for the two blocked states.

## Notes
- A watcher with `immediate: true` reloads credit notes when any of these change: the target id, `invoiceAvailable`, the order's `status`, its `paymentStatus`, or the store's `documentsRevision`. The comments say a refund writes its note after the response, so the list follows the order changing rather than a click.
- Credit-note load failures are swallowed on purpose. The section is supplementary, so the order stays usable.
- Each credit-note download counts against the invoicing rate limit, so the file downloads one note per click.
- Invoice loading state is local, so paging through or cancelling an order does not spin the invoice buttons.
