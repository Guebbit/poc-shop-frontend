---
source: src/modules/payments/views/PaymentsList.vue
source_sha256: 368b87eb50c122e04f55140895fb39ac87c20e508fa1e63e6b8bd1ef13c77a42
context_sha256: 70c0ba74d851603749d38c878e3fdb0ecd4646e80fc4da992e7e0c13d3b640be
generated_at: 2026-12-14T12:18:33.191378+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/payments/views/PaymentsList.vue

## Purpose
The staff payments page. It shows four tabs (all payments, awaiting bank transfer, refunds, needs attention) over data the backend already holds. The tabs are views of the same records, so a payment or refund opened on one tab is the same record the drawer opens on another. It also hosts the order-reference (RF) lookup and the shared payment drawer.

## Key elements
- **Named script block**: exports `name: 'PaymentsListPage'` so the component has a stable name for devtools and `<KeepAlive>`. `<script setup>` can't declare a name itself.
- **`PaymentsTab`** and **`tabs`**: the tab ids, in display order: `all`, `awaiting`, `refunds`, `attention`.
- **`initialTab()`**: reads `?tab=` from the route and falls back to `all` if the value isn't a known tab.
- **`activeTab` / `selectTab(tab)`**: holds the current tab. `selectTab` writes it to the URL with `router.replace`, so tab clicks don't add history entries. The `all` tab removes the `tab` param, and other query params are kept.
- **`picked` / `drawerOpen` / `openDrawer(payment)`**: track which payment the drawer shows and whether it is open.
- **`reloadKey` / `handleChanged(payment?)`**: when the drawer reports a money change, `picked` is replaced with the re-read payment (if one was given) and `reloadKey` is incremented. That key is bound to each tab's content, so the content remounts and reloads.
- **`handleReferenceFound(orderId)`**: the `@found` handler for the reference search. It resolves the `OrderEdit` route by name with `linkIfRouted`, then pushes it through `routerLinkI18n`. If the route doesn't exist, it resolves without doing anything.
- **Template**: renders `OrderReferenceSearch` only when `session.can('create', 'Payment')`. Below it are `v-tabs` (labels from the i18n keys `payments-list-page.tab-<tab>`, test hooks `data-test="payments-tab-<tab>"`), a `v-tabs-window` with one item per tab, and the `PaymentDrawer`.

## Relationships
- `PaymentsTable` and `AwaitingTransfersTable` emit `select`, which calls `openDrawer`.
- `RefundsTable` and `AttentionList` are rendered with no event handlers, so they don't open the drawer from this view.
- `PaymentDrawer` is bound with `v-model` to `drawerOpen` and receives `picked` as its `payment` prop. Its `changed` event triggers `handleChanged`.
- `OrderReferenceSearch` emits `found` with an order id, which `handleReferenceFound` uses to navigate.
- The two specs, `payments-list-view.spec.ts` and `payments-list-refused-refund.spec.ts`, cover this view.
- It also uses `useSessionStore`, the router and route, `vue-i18n`, and the helpers `linkIfRouted` and `routerLinkI18n`.

## Notes
- The `payments` module has no order route of its own. The jump to the order only happens when the build ships `orders` and registers `OrderEdit`. Otherwise the lookup result does nothing.
- All four tab contents sit inside `v-tabs-window-item`s and share one `reloadKey`, so a change made in the drawer reloads the tab contents together.
- `router.replace` is called with `void` and an eslint-disable comment. Navigation failures are reported through `router.onError`.
