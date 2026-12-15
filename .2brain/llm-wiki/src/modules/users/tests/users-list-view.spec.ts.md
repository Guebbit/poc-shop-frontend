---
source: src/modules/users/tests/users-list-view.spec.ts
source_sha256: 5eacb030a3be8edb1b7d54fdb56f6b56030784599f5f4576d9c9c7a2d2bb7652
context_sha256: 107c65181f8c264b8c6c6eda97942684b0fd02dabdffa5c08ee2d67baceea5d2
generated_at: 2026-12-14T13:10:37.743372+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/users/tests/users-list-view.spec.ts

## Purpose
Page-level Vitest spec for the users list view. It covers three areas: server-side header sorting, per-row action buttons driven by each row's `actions` object, and the table's state when the search fails. It uses the same template as the orders list's "sorting from the header" suite. The sort plumbing itself belongs to `useServerSort`, not this file.

## Key elements
- **`vi.mock('@api')`**: keeps the real module but replaces `searchUsers` with `vi.fn()`. This is the one client call the page's search makes.
- **`router`**: a memory-history router with a `/:locale` parent route. Its children come from `collectModuleRoutes(enabledModules)`.
- **`mountWithRows(items?)`**: mocks `searchUsers` to resolve a contract-shaped search-users response (one page, `totalItems` equal to the row count). It then mounts `UsersList` with the router, vuetify and i18n plugins and flushes promises. By default it uses one `aUser()`.
- **`headOf(wrapper, title)`**: finds a `<th>` by its visible text.
- **`scheduledRow()`**: a soft-deleted user with `purgeAt` set (scheduled for erasure by its owner) and `delete: false` in its actions.
- **`beforeEach`**: creates a fresh Pinia, clears mocks, loads the `en` locale, then pushes `/en/users` and waits for the router to be ready.
- **Suites:**
  - *Sorting from the header*:
    - A click on Email sets the store's sort filter to `email` and calls `searchUsers` with `sort: ['email']`.
    - A second click on Username gives `-username`.
    - Role and Active headers are not `v-data-table__th--sortable`. Email and Created at are.
  - *Row actions follow each row's own `actions`*:
    - A full-permission row shows `row-access`, `row-delete`, `row-edit` and `row-hard-delete`. A row with `NO_USER_ACTIONS` shows only `row-view`.
    - A restorable row shows `row-restore` instead of `row-delete`.
    - The owner-requested-deletion cases:
      - The `row-erases-on` chip appears only on scheduled rows.
      - Restoring a scheduled row asks via the dialog store's `confirm`. Declining does not call `restoreUser`, and confirming does.
      - Restoring an admin's own soft delete skips the dialog.
    - A row that allows only profile edit shows edit and access but no delete or hard-delete.
    - A ban-only row shows access but not edit.
  - *A failed load*: a rejected `searchUsers` makes the table show "Couldn't load this list. Try again." and not "No data available".

## Relationships
- Mounts `src/modules/users/views/UsersList.vue`.
- Asserts on and spies on the users store from `src/modules/users/store.ts` (its sort filter and `restoreUser`).
- Calls `wireModulesIntoCore()` from `tests/support/unit/wire-modules.ts` at import time.
- Gets `aUser`, `ALL_USER_ACTIONS`, `NO_USER_ACTIONS` and `userActionsOf` from `tests/support/unit/fixtures-users.ts`.
- Builds the mocked API response with `contractResponse` from `tests/support/unit/orval-fixture-schema.ts`.
- Uses `asStub` from `tests/support/stub.ts` to cast that response to the `searchUsers` return type.

## Notes
- The row-action tests locate buttons by `data-test` attributes (`row-*`). `writesOf` ignores `row-view`.
- The Pinia store is real. Only `searchUsers` is mocked, and `confirm` and `restoreUser` are spied on where needed.
- The sortable-column check relies on Vuetify's `v-data-table__th--sortable` class.
