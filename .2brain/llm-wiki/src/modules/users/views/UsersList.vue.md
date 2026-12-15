---
source: src/modules/users/views/UsersList.vue
source_sha256: eb3e53ede83ea557f79fe256688e680c178cbe181a51a1952a549bae282edc94
context_sha256: ab2bbde619dc73f7a0abb6aa388450d48876e1b426a2610f235d2ed9686ea28e
generated_at: 2026-12-14T13:12:00.859489+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/users/views/UsersList.vue

## Purpose
Users list/search page (component name `UsersListPage`). It connects the users store's paginated search to a filter form and a `DataTable`. Each row has actions for view, edit, delete, hard-delete, restore and managing access. The file has two script blocks: a plain one that sets the component `name`, and a `<script setup>` with the logic.

## Key elements
- **Named script block**: `export default { name: 'UsersListPage' }`. The `<script setup>` block can't declare a name, so this block does.
- **Store bindings**:
  - Actions from `useUsersStore()`: `watchSearchUsers`, `applyAccessChange`, `deleteUser`, `hardDeleteUser`, `restoreUser`.
  - Reactive state via `storeToRefs`: `filters`, `pageItemList`, `selectedUserId`, `pageCurrent`, `pageSize`, `pageTotal`, `loading`.
- **`useUserAccessDialog()`**: supplies the access dialog's open state, target and options. It also supplies a promise-returning `request()`, plus `confirm` and `cancel`.
- **Filter models**:
  - `activeOptions`/`activeChoice` use `null` for "all". The comment explains that `undefined` would make Vuetify post the label.
  - `deletedOptions`/`deletedChoice` come from `use-deleted-filter-options`.
  - `activeChoice` and `deletedChoice` write back into `filters`.
- **`tableHeaders`**: a computed list of localized `CoreDataTableHeader<UserListItem>` columns: image, id, username, email, role, active, createdAt and actions. `image` and `actions` are `synthetic`.
- **`useListUrlState`**: syncs `filters`, page and page size to the URL. The params are `text`, `id`, `email`, `username`, `active`, `deleted` and `sort`. It returns `sync`, used as `syncUrl`.
- **`watchSearchUsers({ partial: true, onError })`**: returns `search` and `error` (`searchError`). `partial: true` means list rows are merged over any cached full account and never replace it. Search failures are shown as toasts through `notifyErrorMessages`.
- **`useListSearch`**: provides `handleSearch` and `handleReset`. Both restart from the first page, and `onApplied` calls `syncUrl`.
- **`sortableKeys` / `useServerSort`**: `sortFieldsOf(UserSortItem)` limits sorting to the columns the API can order by. `useServerSort` stores the sort in `filters.sort` and calls `handleSearch`.
- **`useBlockingError` + `useRowActions`**: `rowActionError` is shared by delete and hard-delete, and shown as an alert above the table. `run` and `runConfirmed` are the write pipelines.
- **`handleDelete(userId, username)`**: a confirmed soft delete via `runConfirmed`. It reloads with `search(true)` afterwards.
- **`confirmScheduledRestore(item)`**: opens a warning confirm through `useDialogStore()`.
- **`handleRestore(item)`**: restores a row. It asks for confirmation only when `item.purgeAt` is set, meaning the owner asked for deletion. It reloads afterwards.
- **`handleManageAccess(item)`**: calls `requestAccessChange` with the row's id, username and role. After the admin confirms, it sends only the changed fields. The rest of this handler is not visible in the provided content.
- **Other imports**: `useSessionStore`, `useTouchFriendlySize` (`rowActionSize`), `formatDate`/`formatDeadline`, `LazyImage`, `RowDeletedChip`, `ListPagination`, `PageSizeSelect`, `ListSearchActions` and `InlineErrorAlert`.

## Relationships
- **`src/modules/users/components/UserAccessDialog.vue`**: imported as `UserAccessDialog` for role and active-status changes. The dialog's own note explains why an unchanged `role` must never be sent.
- **`src/modules/users/composables/use-user-access-dialog.ts`**: provides the dialog state and the promise-based `request()` that `handleManageAccess` awaits.
- **`src/modules/users/enums.ts`**: `DeletedFilter` defines the allowed `deleted` URL values. `UserSortItem` defines the sortable columns.
- **`src/modules/users/store.ts`**: `useUsersStore` supplies the search, delete, hard-delete, restore and access-change actions, and the filter and pagination state.
- **`src/modules/users/tests/users-list-view.spec.ts`**: the spec covering this view.

## Notes
- Row actions are not decided by the session. Each row carries its own server-provided `actions`, which cover key and rank for that admin and account. The session store is used only for the create button, which needs `create:User`.
- Failure channels differ. Row write failures (delete, restore, access change) block the list in place through `rowActionError`. Search failures are ambient and show as toasts. The comments point to `docs/understand/request-flow.md`.
- A soft delete drops the row from local state and then reloads, so the active "deleted" filter matches the server again.
- The `image` column is `synthetic` even though `imageUrl` is a real field. A sortable column of URLs would offer an ordering nobody wants.
