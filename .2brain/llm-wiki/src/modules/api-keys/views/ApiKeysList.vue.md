---
source: src/modules/api-keys/views/ApiKeysList.vue
source_sha256: 1974dc655c09e4dfae68f31966bdfae187869d22c3c077a625f08d57a81fbbbe
context_sha256: 704a230024e9687df541e6bdf8d655cf834f4a02498b74a6ccb9ec17c8b4f572
generated_at: 2026-12-14T10:46:54.627101+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/api-keys/views/ApiKeysList.vue

## Purpose
The credentials list page for the api-keys module (component name `ApiKeysListPage`). It shows machine-to-machine API keys in a server-sorted, paginated `DataTable` with a per-row revoke action and a create button. There is no filter form. The only query criteria are the header sort, the page and the page size. Revoked keys stay in the list, and the status chip shows the server-provided `status` rather than anything derived locally.

## Key elements
- **Two script blocks**: a plain `<script>` that only sets `name: 'ApiKeysListPage'`, and a `<script setup lang="ts">` with the logic.
- **Store wiring**: `useApiKeysStore()` supplies `watchApiKeysSearch` and `revokeCredential`. Through `storeToRefs` it also supplies `filters`, `pageItemList`, `pageCurrent`, `pageSize`, `pageTotal` and `loading`. `filters` holds only the sort.
- **`useListUrlState`**: syncs `sort` (string), page and page size to the URL. It runs before the search so the first read uses what the link names.
- **`tableHeaders`**: a computed list of localized `CoreDataTableHeader<ApiKey>` columns. These are name, publicPrefix, permissions, status, lastUsedAt, createdAt, expiresAt, revokedAt and actions. `status` and `actions` are marked `synthetic`.
- **`search` / `searchError`**: from `watchApiKeysSearch`. A failed request produces a toast through `notifyErrorMessages`. `searchError` switches the table's empty text between `generic.load-failed` and `generic.no-data`.
- **`handleSearch`**: from `useListSearch`. It applies a new sort from the first page and calls `syncUrl`.
- **`sortableKeys` / `sortBy`**: `sortFieldsOf(ApiKeySortItem)` limits sorting to the columns the API can order by. `useServerSort` writes the header sort into `filters.sort`.
- **`statusColor`**: maps `active`, `expired`, `revoked` and `suspended` to theme colors.
- **`rowActionError` and `useRowActions` / `runConfirmed`**: `useBlockingError` provides the blocking message, shown in an `InlineErrorAlert` above the table. `runConfirmed` runs the confirm, revoke and toast pipeline, and failures go into that alert.
- **`handleRevoke(apiKey)`**: builds an optional link to the `AuditLog` route, filtered by `audit-credential` = `sk_${publicPrefix}`. It then calls `runConfirmed` with a confirm message, an optional audit link, the action `revokeCredential(apiKey.id)` and a success toast.
- **Template**:
  - A toolbar with `PageSizeSelect` and a create button.
  - The `InlineErrorAlert`.
  - A `DataTable` with custom cell slots. Revoked rows get muted name and prefix styling, permissions render as chips, and dates use `formatDate` / `formatDateTime` with `EMPTY_VALUE` as the fallback.
  - A `ListPagination` after the table (the visible content cuts off there).

## Relationships
- **`src/modules/api-keys/store.ts`**: the source of all list state and of the search and revoke actions (`watchApiKeysSearch`, `revokeCredential`, `filters`, `pageItemList`, `pageCurrent`, `pageSize`, `pageTotal`, `loading`).
- **`src/modules/api-keys/enums.ts`**: `ApiKeySortItem` defines which columns can be sorted server-side.
- **Tests**: `api-keys-list-loading.spec.ts`, `api-keys-list-revoke.spec.ts` and `api-keys-list-url.spec.ts` cover this view's loading, revoke and URL-state behavior. The `data-test` hooks `api-key-status`, `api-key-last-used`, `row-revoke` and `api-keys-list-row-action-error` are exposed in the template.

## Notes
- **Create button**: it is gated by `session.can('create', 'ApiKey')` and links to the `ApiKeyCreate` route.
- **Revoke button**: it is gated by each row's own `item.actions.revoke` and is disabled while `loading`.
- **Audit link in the revoke dialog**: it appears only if the build ships the `AuditLog` route (`linkIfRouted`) and the session passes `canAccess` for it (`read:AuditLog`).
- **Key name format**: the stored name of a key is `sk_` plus the list's `publicPrefix`.
- **Row-action failures vs. search failures**: row-action failures block in place through `rowActionError`, while search failures only toast. The code comment points to `docs/understand/request-flow.md`.
- **Revoke click handler**: it uses `@click.stop`, so the click does not propagate.
- **Touch targets**: `rowActionSize` enlarges the revoke button on small screens.
- **Shared UI and infrastructure**: it also uses `DataTable`, `ListPagination`, `PageSizeSelect`, `InlineErrorAlert`, the `use-list-*`, `use-server-sort`, `use-row-actions`, `use-blocking-error` and `use-touch-friendly-size` composables, and the session store.
