---
source: src/modules/orders/views/OrdersList.vue
source_sha256: 7606be9dbb94cb93011de9b25fcbce55df78bf9860789e9877c4981ccccff826
context_sha256: 98ef1ecf8a5abc034dfb33e5820dfc0654b6996f89c45fecdcf3a927b88bfbd4
generated_at: 2026-12-19T11:34:29.084405+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/orders/views/OrdersList.vue

## Purpose
Orders list/search page, used in two scopes through the `scope` prop. `mine` is the account page and always lists the viewer's own orders, with no staff controls. `all` is the staff page (`/sales/orders`) and lists every order, with extra search boxes, date ranges and a transfer queue. It connects the orders store's paginated search to a filter form and a `DataTable`. Row actions (view, edit, delete, hard-delete) depend on the signed-in role.

## Key elements
- **Named script block**: exports `name: 'OrdersListPage'` so devtools and `<KeepAlive>` get a stable name.
- **`scope` prop**: `'mine' | 'all'`, default `'mine'`. `OrdersList` is the `mine` route and `SalesOrders` is the `all` route.
- **`isStaff`**: computed as `scope === 'all'`. It gates the staff-only filters and the `userId` URL param.
- **`handleReferenceFound(orderId)`**: the `@found` handler for `OrderReferenceSearch`. It pushes the `OrderEdit` route with the order id.
- **Store usage**: takes `watchSearchOrders`, `deleteOrder`, `hardDeleteOrder`, `restoreOrder` and `exportOrdersCsv` from `useOrdersStore()`. It takes `filters`, `ordersList`, `pageItemList`, `selectedOrderId`, `pageCurrent`, `pageTotal`, `pageSize` and `loading` through `storeToRefs`.
- **`tableHeaders`**: computed, localized columns: id/order, status, payment (synthetic), total, created date, paid date, actions (synthetic).
- **`useListUrlState`**: syncs filters, page, page size and sort to the URL. The schema covers id, productId, email, orderNumber, status, fulfillmentStatus, paymentMethod, paymentStatus, returnStatus, created/paid date ranges, deleted and sort. `userId` is included only when `isStaff` is true.
- **`pinOwner()`**: runs once before the search. On `mine` it sets `filters.userId` to the viewer's id. On `all` it clears a `userId` equal to the viewer's own, unless the URL query contains `userId`.
- **`watchSearchOrders({ partial: true, onError })`**: returns `search` and `error`. Errors are shown as toasts through `notifyErrorMessages`. `partial: true` means list rows are merged over any cached full order and never replace it.
- **`loadFailed`**: true when the search errored, loading is finished and no rows are shown. It separates a failed load from an empty list.
- **`STATUS_COLORS` / `statusColor`**: maps each `OrderStatus` to a theme color. `satisfies Record<OrderStatus, ThemeColor>` makes a new status a type error if it is missing. The fallback color is `secondary`.
- **Filter options and choices**: `statusOptions`/`statusChoice`, `fulfillmentOptions`/`fulfillmentChoice` and `paymentStatusOptions`, plus `deletedOptions` from `useDeletedFilterOptions()`. Each option list starts with an "any" entry whose value is `null`. Each choice uses `useAnyFilterChoice`. `awaiting_shipment` in the fulfillment options has its own label key.
- **UI helpers**: `useTouchFriendlySize` (`rowActionSize`), `useListSearch`, `useServerSort`, `useRowActions`, `sortFieldsOf` and `OrderSortItem` are imported. Other imports include `ListPagination`, `PageSizeSelect`, `ListSearchActions`, `RowDeletedChip`, `InlineErrorAlert`, `ListEmptyState`, `DataTable`, `saveDownload`, `formatCurrency`, `formatDate` and `useBlockingError`.

## Relationships
- **`src/modules/orders/store.ts`**: provides the search, delete, hard-delete, restore and CSV-export actions, and the reactive filters and pagination state.
- **`src/modules/orders/enums.ts`**: supplies `OrderStatus`, `OrderFulfillmentFilter`, `OrderPaymentStatus`, `OrderReturnStatus`, `DeletedFilter` and `OrderSortItem`. These drive the filter options and the URL-state schema.
- **`src/modules/orders/domain/index.ts`**: `exportRefusalOf` is imported from here. It is defined in `src/modules/orders/domain/export-refusal.ts`.
- **`src/modules/orders/tests/orders-list-view.spec.ts`**: the view's spec.
- **`src/modules/orders/views/HeldAccounts.vue`**: a sibling view. This file's visible content shows no direct interaction with it.
- **`tests/unit/scripts/mutation/ci/waves.spec.ts`**: a mutation-CI spec. This file's visible content shows no direct interaction with it.

## Notes
- The URL-state schema is built once per mount. `isStaff` is fixed for the page, which is why an ESLint reactivity-loss rule is disabled at that line.
- On the account page, the owner is pinned and never appears in the URL. A staff account's "my orders" would list the whole shop without this.
- The "any" select option uses `null`, not `undefined`. Vuetify treats an `undefined` item value as "use the title", so the translated label would be posted as the filter.
- The route guard (`meta.can: ['display', 'Order']`) keeps customers off the staff page. Warehouse and support can read every order and edit none.
- `OrderReferenceSearch` comes from `@/modules/payments` and is mounted here, not reimplemented. It names no route, so this page handles navigation.
