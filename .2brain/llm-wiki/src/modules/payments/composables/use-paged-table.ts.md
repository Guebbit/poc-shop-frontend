---
source: src/modules/payments/composables/use-paged-table.ts
generated_at: 2026-12-19T11:35:40.095587+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/payments/composables/use-paged-table.ts

## Purpose
Shared paging logic for the staff payments tabs. It provides a fixed page size, a 1-based current page, a page count derived from the store's total, and a single `load` function that reads the current page on mount and whenever the page changes. A failed read is shown as a toast here, once, so each tab doesn't have to handle it.

## Key elements
- `PAYMENTS_TABLE_PAGE_SIZE` (`10`): rows per page on every tab.
- `PagedTable` (interface): the return shape.
  - `page`: the current page, 1-based, bound to the pager.
  - `pageTotal`: the page count.
  - `loadFailed`: true if the last read failed. A tab can use it to show a failure message instead of "no rows".
  - `load`: reads the current page.
- `usePagedTable(total, fetchPage)`: the composable.
  - `total` is a `Ref<number>` holding the store's row total.
  - `fetchPage(page, pageSize)` is the store read for one page.
  - `pageTotal` is `Math.ceil(total / PAYMENTS_TABLE_PAGE_SIZE)`.
  - `load` clears `loadFailed`, calls `fetchPage(page, PAYMENTS_TABLE_PAGE_SIZE)`, and catches any error. On error it sets `loadFailed = true` and calls `notifyErrorMessages(addMessage, error)`. It never rethrows.
  - A `watch` on `page` calls `load`, and `onMounted` calls it once.

## Relationships
- Imports `useNotificationsStore` from `@guebbit/vue-toolkit` for `addMessage`, and `notifyErrorMessages` from `@/infrastructure/utils/errors.ts` to turn errors into toasts. That errors utility is not one of the listed graph neighbors.
- The payments table components (`PaymentsTable.vue`, `AwaitingTransfersTable.vue`, `RefundsTable.vue`, `AttentionList.vue`) are listed as graph neighbors. Their wiring is not visible in this file, but its docs say the paging is shared by "every staff payments tab".
- `src/infrastructure/utils/logger.ts` and `src/modules/payments/index.ts` are graph neighbors. This file shows no direct interaction with either.

## Notes
- `usePagedTable` registers `onMounted` and a `watch`, so it must be called during component `setup`.
- `load` is the only error path. `loadFailed` is reset when the next read starts, not when it succeeds.
- Changing `page` triggers a reload. Nothing here resets `page` to 1 or clamps it if `total` shrinks.
- The `eslint-disable` comments for floating promises are intentional, because `load` handles its own failures.
