---
source: src/modules/payments/composables/use-paged-table.ts
generated_at: 2026-12-14T12:10:42.080922+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/payments/composables/use-paged-table.ts

## Purpose
Shared paging logic for the staff payments tabs. It provides a fixed page size, a 1-based current page, a page count derived from the store's total, and a single `load` function that reads the current page on mount and on every page change. A failed read is reported as a toast here, so each tab doesn't have to do it.

## Key elements
- `PAYMENTS_TABLE_PAGE_SIZE` – constant `10`, the rows per page on every tab.
- `PagedTable` – the return type:
  - `page`: `Ref<number>`, the 1-based page, bound to the pager.
  - `pageTotal`: `Ref<number>`, the page count.
  - `loadFailed`: `Ref<boolean>`, true if the last read failed. An empty tab can use it to show a failure instead of "no rows".
  - `load`: reads the current page.
- `usePagedTable(total, fetchPage)` – the composable.
  - `total` is a `Ref<number>` holding the store's row total.
  - `fetchPage(page, pageSize)` is the store read for one page.
  - `pageTotal` is `Math.ceil(total / PAYMENTS_TABLE_PAGE_SIZE)`.
  - `load` clears `loadFailed` and calls `fetchPage`. On rejection it sets `loadFailed` to true and toasts the error. It never rethrows.
  - A `watch` on `page` calls `load`, and `onMounted` calls it once on mount.

## Relationships
- Uses `useNotificationsStore` from `@guebbit/vue-toolkit` and `notifyErrorMessages` (imported from `@/infrastructure/utils/errors.ts`) to produce the error toast.
- The neighbor `AwaitingTransfersTable.vue`, `PaymentsTable.vue` and `RefundsTable.vue` are the tabs this composable is written for. Each passes its own store total and page-read function.
- `src/modules/payments/index.ts` and `src/infrastructure/utils/logger.ts` are listed as graph neighbors. Nothing in this file's content shows a direct interaction with either.

## Notes
- Because `load` swallows failures, callers awaiting it cannot detect an error. They have to read `loadFailed`.
- `loadFailed` is reset when the next read starts, not when it succeeds.
- The initial read happens in `onMounted`, so the composable must be called inside a component setup.
- Changing `page` triggers a read, but a change in `total` does not.
- The `watch` and `onMounted` calls discard the promise with `void`, with ESLint no-floating-promises disabled. This is deliberate, since `load` handles its own failures.
