---
source: src/modules/orders/views/OrdersList.vue
generated_at: 2026-12-14T12:05:44.919062+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/orders/views/OrdersList.vue

## Purpose
Orders list/search page for the orders module. One component serves two scopes over the same endpoint: `mine` (the account page, pinned to the signed-in viewer's own orders, no staff controls) and `all` (the staff page at `/sales/orders`, every order, with extra search boxes, date ranges and the transfer queue). It connects the orders store's paginated search to a filter form and a `DataTable`, with per-row actions gated on the signed-in role.

## Key elements
- **Named component block**: a plain `<script>` exports `name: 'OrdersListPage'` (for devtools and `<KeepAlive>`), next to `<script setup lang="ts">`.
- **`scope` prop**: `'mine' | 'all'`, default `'mine'`. The route chooses it: `OrdersList` is `mine` and `SalesOrders` is `all`.
- **`isStaff`**: computed, true when `scope === 'all'`. It gates the staff-only filters and the `userId` URL param.
- **`handleReferenceFound(orderId)`**: the `@found` handler for `OrderReferenceSearch`. It pushes the `OrderEdit` route with `routerLinkI18n`.
- **`tableHeaders`**: a computed list of localized `CoreDataTableHeader<OrderListItem>` columns: id/order, status, payment (synthetic), total, created, paid, actions (synthetic).
- **`useListUrlState`** (`syncUrl`): syncs filters, page and page size to the URL. The schema covers id, productId, email, orderNumber, status, fulfillmentStatus, paymentMethod, paymentStatus, returnStatus, the created/paid date ranges, deleted and sort. `userId` is included only when `isStaff`.
- **`pinOwner()`**: runs once before the search. On `mine` it sets `filters.userId` to the viewer's id. On `all` it clears a `userId` equal to the viewer's id unless the URL query contains `userId`.
- **`watchSearchOrders({ partial: true, onError })`**: gives `search` and `searchError`. Errors are shown as toasts through `notifyErrorMessages`.
- **`loadFailed`**: true when the search errored, nothing is loading and the list is empty. This tells a failed load apart from "no orders".
- **`STATUS_COLORS` / `statusColor`**: maps each `OrderStatus` to a theme color. `satisfies Record<OrderStatus, ThemeColor>` makes the type check fail if a status is missing. Unset status falls back to `secondary`.
- **Filter options and models**: `statusOptions`/`statusChoice`, `fulfillmentOptions`/`fulfillmentChoice` and `paymentStatusOptions` each add an "any" row. `statusChoice` and `fulfillmentChoice` use `useAnyFilterChoice`. `deletedOptions` comes from `useDeletedFilterOptions`.
- **Store usage**: the store actions `deleteOrder`, `hardDeleteOrder`, `restoreOrder` and `exportOrdersCsv` are destructured. The reactive state `filters`, `ordersList`, `pageItemList`, `selectedOrderId`, `pageCurrent`, `pageTotal`, `pageSize` and `loading` is taken through `storeToRefs`.
- **UI building blocks imported**: `DataTable`, `ListPagination`, `PageSizeSelect`, `ListSearchActions`, `RowDeletedChip`, `InlineErrorAlert`, `ListEmptyState`, `useTouchFriendlySize` (`rowActionSize`), `useRowActions`, `useServerSort`, `useListSearch` and `useBlockingError`.

## Relationships
- **`src/modules/orders/store.ts`**: `useOrdersStore` supplies the search, the delete/restore/export actions and the filter and pagination state.
- **`src/modules/orders/enums.ts`**: supplies `OrderStatus`, `OrderFulfillmentFilter`, `OrderPaymentStatus`, `OrderReturnStatus`, `DeletedFilter` and `OrderSortItem`. These drive the select options, the URL param schema and `STATUS_COLORS`.
- **`src/modules/orders/domain/index.ts` and `src/modules/orders/domain/export-refusal.ts`**: `exportRefusalOf` is imported from the domain barrel. It is related to the CSV export, but the visible part of the file doesn't show how it is used.
- **`src/modules/orders/tests/orders-list-view.spec.ts`**: the view's test spec.
- **`src/modules/orders/views/HeldAccounts.vue`**: a sibling view in the same folder. The visible code shows no direct interaction with it.

## Notes
- The `userId` schema entry is evaluated once per mount (an eslint-disable explains this), so `scope` is not expected to change while the component is mounted.
- `null`, not `undefined`, is the value of the "any" select rows. Vuetify treats an `undefined` item value as "use the title", which would post the translated label as the filter.
- On the staff page, the route guard (`meta.can: ['display', 'Order']`) keeps customers out. It admits warehouse and support, who can read every order but edit none.
- A failed later search keeps the rows already shown and only toasts.
- Search uses `partial: true`. List items are merged over fully cached orders and never replace them, so the detail page still has the whole order.
- `useSessionStore` (from `@/infrastructure/session.ts`) provides the viewer id used by `pinOwner` and the role used to gate row actions.
