---
tags:
  - 2brain
  - 2brain/arch
  - project/target-repo
type: architecture
component: Request_Ordering_Store_State_Synchronization
---

```mermaid
graph LR
    Viewer_Scoped_Domain_Store_Consumers["Viewer-Scoped Domain Store Consumers"]
    Request_Ordering_Era_Barrier_Primitives["Request Ordering & Era-Barrier Primitives"]
    Address_Task_State_Stores["Address & Task State Stores"]
    Viewer_Scoped_Domain_Store_Consumers -- "Consumes the take-ticket / claim / reset concurrency contract" --> Request_Ordering_Era_Barrier_Primitives
    Request_Ordering_Era_Barrier_Primitives -- "calls" --> Viewer_Scoped_Domain_Store_Consumers
    Address_Task_State_Stores -- "Provides the Zod validation boundary for address records the addresses store writes" --> Viewer_Scoped_Domain_Store_Consumers
    Address_Task_State_Stores -- "Applies the same one-write-at-a-time, era-safe discipline to task and address mutations" --> Request_Ordering_Era_Barrier_Primitives
```

## Details

The concurrency-control layer that guarantees answer-ordering for requests writing the same state. createRequestTickets issues monotonically-increasing tickets; an answer is applied only if no fresher answer has been applied since, preventing a slow stale response from overwriting a newer one. reset acts as an era barrier so a late answer for the previous viewer is kept out of the next viewer's store. useResetOnViewerChange wires this barrier to Vue's reactivity. The stores that consume these primitives all follow the same take-ticket, send, claim-on-answer pattern, making this group the shared state-synchronization contract for all read/write stores.

### Viewer-Scoped Domain Store Consumers
The domain stores that adopt the ticket/era contract to keep one person's data from outliving their session. Each store owns a createRequestTickets() instance, takes a ticket when a request leaves, claims on answer, and calls useResetOnViewerChange to reset both its state and its tickets when the viewer changes. This group spans the account, orders, addresses, stats, and stock-alerts stores — the broad set of read/write stores whose shared invariant is 'a late answer for the previous person never lands in the next person's store.'

**Related Classes/Methods**:

- `src.modules.orders.own-purchase-hold-store.useOwnPurchaseHoldStore`:25-71
- `src.modules.account.stores.oauth-links.useAccountOAuthLinksStore`:50-128
- `src.modules.account.stores.sessions.useAccountSessionsStore`:21-87
- `src.modules.addresses.stores.addresses.useAddressesStore`:28-144

**Source Files:**

- `src/infrastructure/utils/use-reset-on-viewer-change.ts`
  - `src.infrastructure.utils.use-reset-on-viewer-change.useResetOnViewerChange` (L22-L35) - Class
  - `src.infrastructure.utils.use-reset-on-viewer-change.watch() callback` (L30-L30) - Function
  - `src.infrastructure.utils.use-reset-on-viewer-change.useResetOnViewerChange.watch() callback` (L31-L33) - Function
- `src/modules/account/stores/oauth-links.ts`
  - `src.modules.account.stores.oauth-links.useAccountOAuthLinksStore` (L50-L128) - Class
  - `src.modules.account.stores.oauth-links.useAccountOAuthLinksStore.defineStore('account-oauth-links') callback` (L50-L128) - Function
  - `src.modules.account.stores.oauth-links.defineStore('account-oauth-links') callback.fetchLinks` (L92-L96) - Class
  - `src.modules.account.stores.oauth-links.useAccountOAuthLinksStore.defineStore('account-oauth-links') callback.fetchLinks.fetchAny() callback` (L93-L96) - Function
  - `src.modules.account.stores.oauth-links.useAccountOAuthLinksStore.defineStore('account-oauth-links') callback.fetchLinks.fetchAny() callback.then() callback` (L95-L95) - Function
  - `src.modules.account.stores.oauth-links.useAccountOAuthLinksStore.defineStore('account-oauth-links') callback.unlinkProvider.fetchAny() callback` (L108-L117) - Function
  - `src.modules.account.stores.oauth-links.useAccountOAuthLinksStore.defineStore('account-oauth-links') callback.unlinkProvider.fetchAny() callback.then() callback` (L112-L115) - Function
  - `src.modules.account.stores.oauth-links.useAccountOAuthLinksStore.defineStore('account-oauth-links') callback.unlinkProvider.fetchAny() callback.then() callback.then() callback` (L115-L115) - Function
  - `src.modules.account.stores.oauth-links.useAccountOAuthLinksStore.defineStore('account-oauth-links') callback.useResetOnViewerChange() callback` (L122-L125) - Function
- `src/modules/account/stores/sessions.ts`
  - `src.modules.account.stores.sessions.useAccountSessionsStore` (L21-L87) - Class
  - `src.modules.account.stores.sessions.useAccountSessionsStore.defineStore('account-sessions') callback` (L21-L87) - Function
  - `src.modules.account.stores.sessions.defineStore('account-sessions') callback.fetchSessions` (L49-L56) - Class
  - `src.modules.account.stores.sessions.useAccountSessionsStore.defineStore('account-sessions') callback.fetchSessions.fetchAny() callback` (L50-L56) - Function
  - `src.modules.account.stores.sessions.useAccountSessionsStore.defineStore('account-sessions') callback.fetchSessions.fetchAny() callback.then() callback` (L52-L55) - Function
  - `src.modules.account.stores.sessions.defineStore('account-sessions') callback.revokeSession` (L68-L71) - Class
  - `src.modules.account.stores.sessions.useAccountSessionsStore.defineStore('account-sessions') callback.revokeSession.fetchAny() callback` (L69-L70) - Function
  - `src.modules.account.stores.sessions.useAccountSessionsStore.defineStore('account-sessions') callback.revokeSession.fetchAny() callback.then() callback` (L70-L70) - Function
  - `src.modules.account.stores.sessions.useAccountSessionsStore.defineStore('account-sessions') callback.useResetOnViewerChange() callback` (L76-L79) - Function
- `src/modules/addresses/stores/addresses.ts`
  - `src.modules.addresses.stores.addresses.useAddressesStore` (L28-L144) - Class
  - `src.modules.addresses.stores.addresses.useAddressesStore.defineStore('addresses') callback` (L28-L144) - Function
  - `src.modules.addresses.stores.addresses.useAddressesStore.defineStore('addresses') callback.readBook` (L58-L64) - Class
  - `src.modules.addresses.stores.addresses.useAddressesStore.defineStore('addresses') callback.readBook.then() callback` (L60-L63) - Function
  - `src.modules.addresses.stores.addresses.useAddressesStore.defineStore('addresses') callback.fetchAddresses.fetchAny() callback` (L71-L71) - Function
  - `src.modules.addresses.stores.addresses.useAddressesStore.defineStore('addresses') callback.addAddress.fetchAny() callback` (L89-L92) - Function
  - `src.modules.addresses.stores.addresses.useAddressesStore.defineStore('addresses') callback.addAddress.fetchAny() callback.sendKeyed() callback` (L90-L91) - Function
  - `src.modules.addresses.stores.addresses.useAddressesStore.defineStore('addresses') callback.addAddress.fetchAny() callback.then() callback` (L92-L92) - Function
  - `src.modules.addresses.stores.addresses.useAddressesStore.defineStore('addresses') callback.updateAddress.fetchAny() callback` (L104-L104) - Function
  - `src.modules.addresses.stores.addresses.useAddressesStore.defineStore('addresses') callback.updateAddress.fetchAny() callback.then() callback` (L104-L104) - Function
  - `src.modules.addresses.stores.addresses.useAddressesStore.defineStore('addresses') callback.setDefaultAddress.fetchAny() callback` (L114-L114) - Function
  - `src.modules.addresses.stores.addresses.useAddressesStore.defineStore('addresses') callback.setDefaultAddress.fetchAny() callback.then() callback` (L114-L114) - Function
  - `src.modules.addresses.stores.addresses.useAddressesStore.defineStore('addresses') callback.removeAddress.fetchAny() callback` (L124-L124) - Function
  - `src.modules.addresses.stores.addresses.useAddressesStore.defineStore('addresses') callback.removeAddress.fetchAny() callback.then() callback` (L124-L124) - Function
  - `src.modules.addresses.stores.addresses.useAddressesStore.defineStore('addresses') callback.useResetOnViewerChange() callback` (L130-L133) - Function
- `src/modules/orders/own-purchase-hold-store.ts`
  - `src.modules.orders.own-purchase-hold-store.useOwnPurchaseHoldStore` (L25-L71) - Class
  - `src.modules.orders.own-purchase-hold-store.useOwnPurchaseHoldStore.defineStore('own-purchase-hold') callback` (L25-L71) - Function
  - `src.modules.orders.own-purchase-hold-store.useOwnPurchaseHoldStore.defineStore('own-purchase-hold') callback.load.fetchAny() callback` (L53-L53) - Function
  - `src.modules.orders.own-purchase-hold-store.useOwnPurchaseHoldStore.defineStore('own-purchase-hold') callback.load.fetchAny() callback.then() callback` (L53-L53) - Function
  - `src.modules.orders.own-purchase-hold-store.useOwnPurchaseHoldStore.defineStore('own-purchase-hold') callback.load.then() callback` (L57-L59) - Function
  - `src.modules.orders.own-purchase-hold-store.useOwnPurchaseHoldStore.defineStore('own-purchase-hold') callback.useResetOnViewerChange() callback` (L65-L68) - Function
- `src/modules/orders/store.ts`
  - `src.modules.orders.store.defineStore('orders') callback.watchOrder` (L353-L363) - Class
  - `src.modules.orders.store.defineStore('orders') callback.hardDeleteOrder` (L375-L376) - Class
  - `src.modules.orders.store.defineStore('orders') callback.restoreOrder` (L385-L386) - Class
  - `src.modules.orders.store.defineStore('orders') callback.cancelOrder` (L403-L411) - Class
  - `src.modules.orders.store.defineStore('orders') callback.overrideStatus` (L425-L426) - Class
  - `src.modules.orders.store.defineStore('orders') callback.correctShippingAddress` (L437-L438) - Class
  - `src.modules.orders.store.defineStore('orders') callback.correctBillingAddress` (L451-L464) - Class
  - `src.modules.orders.store.defineStore('orders') callback.createOrder` (L474-L480) - Class
  - `src.modules.orders.store.defineStore('orders') callback.fetchInvoice` (L501-L502) - Class
  - `src.modules.orders.store.defineStore('orders') callback.fetchCreditNote` (L512-L515) - Class
- `src/modules/stats/domain/chart.ts`
  - `src.modules.stats.domain.chart.ChartSeries` (L11-L18) - Interface
  - `src.modules.stats.domain.chart.ChartModel` (L23-L32) - Interface
  - `src.modules.stats.domain.chart.chartTable.header.chart.series.map() callback` (L45-L45) - Function
  - `src.modules.stats.domain.chart.chartTable.rows.chart.labels.map() callback` (L46-L49) - Function
  - `src.modules.stats.domain.chart.chartTable.rows.chart.labels.map() callback.chart.series.map() callback` (L48-L48) - Function
- `src/modules/stats/domain/csv.ts`
  - `src.modules.stats.domain.csv.toCsv` (L46-L47) - Class
  - `src.modules.stats.domain.csv.toCsv.map() callback.row.map() callback` (L47-L47) - Function
- `src/modules/stats/domain/mermaid.ts`
  - `src.modules.stats.domain.mermaid.xyChartSource` (L52-L62) - Class
  - `src.modules.stats.domain.mermaid.xyChartSource.chart.labels.map() callback` (L56-L56) - Function
  - `src.modules.stats.domain.mermaid.xyChartSource.chart.series.map() callback` (L59-L60) - Function
  - `src.modules.stats.domain.mermaid.xyChartSource.chart.series.map() callback.values.map() callback` (L60-L60) - Function
  - `src.modules.stats.domain.mermaid.pieChartSource` (L70-L78) - Class
  - `src.modules.stats.domain.mermaid.pieChartSource.chart.labels.flatMap() callback` (L74-L75) - Function
- `src/modules/stats/store.ts`
  - `src.modules.stats.store.useStatsStore` (L49-L195) - Class
  - `src.modules.stats.store.useStatsStore.defineStore('stats') callback` (L49-L195) - Function
  - `src.modules.stats.store.defineStore('stats') callback.loadDashboard` (L122-L150) - Class
  - `src.modules.stats.store.useStatsStore.defineStore('stats') callback.loadDashboard.fetchAny() callback` (L124-L148) - Function
  - `src.modules.stats.store.defineStore('stats') callback.loadDashboard.fetchAny() callback.then() callback` (L126-L128) - Function
  - `src.modules.stats.store.useStatsStore.defineStore('stats') callback.loadDashboard.fetchAny() callback.then() callback` (L148-L148) - Function
  - `src.modules.stats.store.defineStore('stats') callback.loadProductSales` (L158-L164) - Class
  - `src.modules.stats.store.useStatsStore.defineStore('stats') callback.loadProductSales.fetchAny() callback` (L159-L163) - Function
  - `src.modules.stats.store.useStatsStore.defineStore('stats') callback.loadProductSales.fetchAny() callback.then() callback` (L160-L163) - Function
  - `src.modules.stats.store.useStatsStore.defineStore('stats') callback.useResetOnViewerChange() callback` (L169-L179) - Function
- `src/modules/stock-alerts/store.ts`
  - `src.modules.stock-alerts.store.useStockAlertsStore` (L20-L127) - Class
  - `src.modules.stock-alerts.store.useStockAlertsStore.defineStore('stock-alerts') callback` (L20-L127) - Function
  - `src.modules.stock-alerts.store.useStockAlertsStore.defineStore('stock-alerts') callback.askedProductIds` (L37-L37) - Class
  - `src.modules.stock-alerts.store.useStockAlertsStore.defineStore('stock-alerts') callback.askedProductIds.computed() callback` (L37-L37) - Function
  - `src.modules.stock-alerts.store.useStockAlertsStore.defineStore('stock-alerts') callback.askedProductIds.computed() callback.items.value.map() callback` (L37-L37) - Function
  - `src.modules.stock-alerts.store.useStockAlertsStore.defineStore('stock-alerts') callback.replaceItems` (L67-L74) - Class
  - `src.modules.stock-alerts.store.useStockAlertsStore.defineStore('stock-alerts') callback.replaceItems.fetchAny() callback` (L68-L74) - Function
  - `src.modules.stock-alerts.store.useStockAlertsStore.defineStore('stock-alerts') callback.replaceItems.fetchAny() callback.then() callback` (L70-L73) - Function
  - `src.modules.stock-alerts.store.defineStore('stock-alerts') callback.fetchStockAlerts` (L81-L81) - Class
  - `src.modules.stock-alerts.store.useStockAlertsStore.defineStore('stock-alerts') callback.fetchStockAlerts.replaceItems() callback` (L81-L81) - Function
  - `src.modules.stock-alerts.store.defineStore('stock-alerts') callback.ensureStockAlerts` (L91-L98) - Class
  - `src.modules.stock-alerts.store.useStockAlertsStore.defineStore('stock-alerts') callback.ensureStockAlerts.catch() callback` (L92-L96) - Function
  - `src.modules.stock-alerts.store.defineStore('stock-alerts') callback.ask` (L107-L107) - Class
  - `src.modules.stock-alerts.store.useStockAlertsStore.defineStore('stock-alerts') callback.ask.replaceItems() callback` (L107-L107) - Function
  - `src.modules.stock-alerts.store.defineStore('stock-alerts') callback.cancel` (L115-L115) - Class
  - `src.modules.stock-alerts.store.useStockAlertsStore.defineStore('stock-alerts') callback.cancel.replaceItems() callback` (L115-L115) - Function
  - `src.modules.stock-alerts.store.useStockAlertsStore.defineStore('stock-alerts') callback.useResetOnViewerChange() callback` (L120-L124) - Function

### Request Ordering & Era-Barrier Primitives
The heart of the subsystem — the pure concurrency primitives plus the flagship stores and cell-save queue that most directly embody the take-ticket / send / claim-on-answer contract. createRequestTickets issues tickets and exposes take/reset; RequestClaim is the callable claim that answers 'may my answer be applied?' and carries isSameEra. useResetOnViewerChange binds the reset barrier to the session viewer. The delivery and wishlist stores are the canonical consumers, and the locales dictionary composables apply the same one-write-at-a-time, viewer-bound discipline to per-cell text saves.

**Related Classes/Methods**:

- `src.infrastructure.utils.request-ticket.createRequestTickets`:48-85
- `src.infrastructure.utils.request-ticket.RequestClaim`:16-27
- `src.modules.wishlist.store.useWishlistStore`:26-170

**Source Files:**

- `src/infrastructure/utils/request-ticket.ts`
  - `src.infrastructure.utils.request-ticket.RequestClaim` (L16-L27) - Interface
  - `src.infrastructure.utils.request-ticket.RequestTickets` (L32-L41) - Interface
  - `src.infrastructure.utils.request-ticket.createRequestTickets` (L48-L85) - Class
  - `src.infrastructure.utils.request-ticket.createRequestTickets.take` (L65-L78) - Method
  - `src.infrastructure.utils.request-ticket.createRequestTickets.take.Object.assign() callback` (L71-L75) - Function
  - `src.infrastructure.utils.request-ticket.createRequestTickets.take.isSameEra` (L76-L76) - Method
  - `src.infrastructure.utils.request-ticket.createRequestTickets.reset` (L79-L83) - Method
- `src/modules/delivery/store.ts`
  - `src.modules.delivery.store.useDeliveryStore` (L61-L393) - Class
  - `src.modules.delivery.store.useDeliveryStore.defineStore('delivery') callback` (L61-L393) - Function
  - `src.modules.delivery.store.useDeliveryStore.defineStore('delivery') callback.fetchPreorderBoard.fetchAny() callback` (L136-L145) - Function
  - `src.modules.delivery.store.useDeliveryStore.defineStore('delivery') callback.fetchPreorderBoard.fetchAny() callback.then() callback` (L138-L144) - Function
  - `src.modules.delivery.store.useDeliveryStore.defineStore('delivery') callback.fetchPreorderSummaries.fetchAny() callback` (L153-L169) - Function
  - `src.modules.delivery.store.useDeliveryStore.defineStore('delivery') callback.fetchPreorderSummaries.fetchAny() callback.collect` (L155-L164) - Class
  - `src.modules.delivery.store.useDeliveryStore.defineStore('delivery') callback.fetchPreorderSummaries.fetchAny() callback.collect.then() callback` (L160-L163) - Function
  - `src.modules.delivery.store.useDeliveryStore.defineStore('delivery') callback.fetchPreorderSummaries.fetchAny() callback.then() callback` (L165-L168) - Function
  - `src.modules.delivery.store.useDeliveryStore.defineStore('delivery') callback.fetchMethods.fetchAny() callback` (L178-L183) - Function
  - `src.modules.delivery.store.useDeliveryStore.defineStore('delivery') callback.fetchMethods.fetchAny() callback.then() callback` (L179-L183) - Function
  - `src.modules.delivery.store.useDeliveryStore.defineStore('delivery') callback.readFulfillment` (L193-L202) - Class
  - `src.modules.delivery.store.useDeliveryStore.defineStore('delivery') callback.readFulfillment.then() callback` (L196-L200) - Function
  - `src.modules.delivery.store.useDeliveryStore.defineStore('delivery') callback.rereadAfterWrite` (L211-L212) - Class
  - `src.modules.delivery.store.useDeliveryStore.defineStore('delivery') callback.rereadAfterWrite.then() callback` (L212-L212) - Function
  - `src.modules.delivery.store.useDeliveryStore.defineStore('delivery') callback.fetchFulfillmentForOrder.fetchAny() callback` (L221-L221) - Function
  - `src.modules.delivery.store.useDeliveryStore.defineStore('delivery') callback.process.fetchAny() callback` (L232-L232) - Function
  - `src.modules.delivery.store.useDeliveryStore.defineStore('delivery') callback.process.fetchAny() callback.then() callback` (L232-L232) - Function
  - `src.modules.delivery.store.useDeliveryStore.defineStore('delivery') callback.failKeyedWrite` (L244-L264) - Class
  - `src.modules.delivery.store.useDeliveryStore.defineStore('delivery') callback.ship.fetchAny() callback` (L277-L284) - Function
  - `src.modules.delivery.store.useDeliveryStore.defineStore('delivery') callback.ship.fetchAny() callback.then() callback` (L283-L283) - Function
  - `src.modules.delivery.store.useDeliveryStore.defineStore('delivery') callback.fulfill.fetchAny() callback` (L296-L303) - Function
  - `src.modules.delivery.store.useDeliveryStore.defineStore('delivery') callback.fulfill.fetchAny() callback.then() callback` (L302-L302) - Function
  - `src.modules.delivery.store.useDeliveryStore.defineStore('delivery') callback.hold.fetchAny() callback` (L315-L315) - Function
  - `src.modules.delivery.store.useDeliveryStore.defineStore('delivery') callback.release.fetchAny() callback` (L325-L325) - Function
  - `src.modules.delivery.store.useDeliveryStore.defineStore('delivery') callback.deliver.fetchAny() callback` (L335-L335) - Function
  - `src.modules.delivery.store.useDeliveryStore.defineStore('delivery') callback.markLost.fetchAny() callback` (L346-L346) - Function
  - `src.modules.delivery.store.useDeliveryStore.defineStore('delivery') callback.editTracking.fetchAny() callback` (L356-L356) - Function
  - `src.modules.delivery.store.useDeliveryStore.defineStore('delivery') callback.useResetOnViewerChange() callback` (L362-L369) - Function
- `src/modules/locales/composables/use-cell-saves.ts`
  - `src.modules.locales.composables.use-cell-saves.save` (L78-L107) - Class
  - `src.modules.locales.composables.use-cell-saves.save.then() callback` (L90-L93) - Function
- `src/modules/locales/composables/use-dictionary-aggregation.ts`
  - `src.modules.locales.composables.use-dictionary-aggregation.useDictionaryAggregation` (L31-L277) - Function
  - `src.modules.locales.composables.use-dictionary-aggregation.appKind` (L44-L46) - Class
  - `src.modules.locales.composables.use-dictionary-aggregation.useDictionaryAggregation.appKind.computed() callback` (L45-L45) - Function
  - `src.modules.locales.composables.use-dictionary-aggregation.useDictionaryAggregation.appKind.computed() callback.apps.value.find() callback` (L45-L45) - Function
  - `src.modules.locales.composables.use-dictionary-aggregation.hasBaseline` (L51-L53) - Class
  - `src.modules.locales.composables.use-dictionary-aggregation.useDictionaryAggregation.hasBaseline.computed() callback` (L52-L52) - Function
  - `src.modules.locales.composables.use-dictionary-aggregation.useDictionaryAggregation.languages.computed() callback` (L61-L62) - Function
  - `src.modules.locales.composables.use-dictionary-aggregation.languages` (L61-L63) - Class
  - `src.modules.locales.composables.use-dictionary-aggregation.useDictionaryAggregation.languages.computed() callback.capabilities.value.filter() callback` (L62-L62) - Function
  - `src.modules.locales.composables.use-dictionary-aggregation.useDictionaryAggregation.appOptions.computed() callback` (L68-L69) - Function
  - `src.modules.locales.composables.use-dictionary-aggregation.appOptions` (L68-L70) - Class
  - `src.modules.locales.composables.use-dictionary-aggregation.useDictionaryAggregation.appOptions.computed() callback.apps.value.map() callback` (L69-L69) - Function
  - `src.modules.locales.composables.use-dictionary-aggregation.useDictionaryAggregation.entriesIndex` (L95-L104) - Class
  - `src.modules.locales.composables.use-dictionary-aggregation.useDictionaryAggregation.entriesIndex.computed() callback` (L95-L104) - Function
  - `src.modules.locales.composables.use-dictionary-aggregation.useDictionaryAggregation.entriesIndex.computed() callback.filter() callback` (L100-L100) - Function
  - `src.modules.locales.composables.use-dictionary-aggregation.useDictionaryAggregation.entriesIndex.computed() callback.map() callback` (L101-L101) - Function
  - `src.modules.locales.composables.use-dictionary-aggregation.useDictionaryAggregation.baselines` (L109-L113) - Class
  - `src.modules.locales.composables.use-dictionary-aggregation.useDictionaryAggregation.baselines.computed() callback` (L109-L113) - Function
  - `src.modules.locales.composables.use-dictionary-aggregation.allKeys` (L146-L153) - Class
  - `src.modules.locales.composables.use-dictionary-aggregation.useDictionaryAggregation.allKeys.computed() callback` (L146-L153) - Function
  - `src.modules.locales.composables.use-dictionary-aggregation.useDictionaryAggregation.missingByTag.computed() callback` (L158-L164) - Function
  - `src.modules.locales.composables.use-dictionary-aggregation.missingByTag` (L158-L165) - Class
  - `src.modules.locales.composables.use-dictionary-aggregation.useDictionaryAggregation.missingByTag.computed() callback.languages.value.map() callback` (L160-L163) - Function
  - `src.modules.locales.composables.use-dictionary-aggregation.useDictionaryAggregation.missingByTag.computed() callback.languages.value.map() callback.allKeys.value.filter() callback` (L162-L162) - Function
  - `src.modules.locales.composables.use-dictionary-aggregation.loadLanguage` (L182-L194) - Class
  - `src.modules.locales.composables.use-dictionary-aggregation.useDictionaryAggregation.loadLanguage.then() callback` (L188-L193) - Function
  - `src.modules.locales.composables.use-dictionary-aggregation.putEntry` (L200-L206) - Class
  - `src.modules.locales.composables.use-dictionary-aggregation.useDictionaryAggregation.putEntry.rows.some() callback` (L203-L203) - Function
  - `src.modules.locales.composables.use-dictionary-aggregation.useDictionaryAggregation.putEntry.rows.map() callback` (L204-L204) - Function
  - `src.modules.locales.composables.use-dictionary-aggregation.dropEntry` (L212-L215) - Class
  - `src.modules.locales.composables.use-dictionary-aggregation.useDictionaryAggregation.dropEntry.filter() callback` (L214-L214) - Function
  - `src.modules.locales.composables.use-dictionary-aggregation.loadBoard` (L226-L234) - Class
  - `src.modules.locales.composables.use-dictionary-aggregation.useDictionaryAggregation.loadBoard.then() callback` (L229-L229) - Function
  - `src.modules.locales.composables.use-dictionary-aggregation.useDictionaryAggregation.loadBoard.then() callback.languages.value.map() callback` (L229-L229) - Function
  - `src.modules.locales.composables.use-dictionary-aggregation.useDictionaryAggregation.loadBoard.catch() callback` (L230-L233) - Function
- `src/modules/locales/composables/use-dictionary-cell-editor.ts`
  - `src.modules.locales.composables.use-dictionary-cell-editor.useDictionaryCellEditor.handleCellClear.remove` (L288-L305) - Class
  - `src.modules.locales.composables.use-dictionary-cell-editor.useDictionaryCellEditor.handleCellClear.remove.then() callback` (L304-L304) - Function
  - `src.modules.locales.composables.use-dictionary-cell-editor.useDictionaryCellEditor.handleCellClear.then() callback` (L314-L325) - Function
  - `src.modules.locales.composables.use-dictionary-cell-editor.useDictionaryCellEditor.handleCellClear.finally() callback` (L326-L328) - Function
  - `src.modules.locales.composables.use-dictionary-cell-editor.useDictionaryCellEditor.hasUnsaved.computed() callback` (L370-L371) - Function
  - `src.modules.locales.composables.use-dictionary-cell-editor.hasUnsaved` (L370-L372) - Class
  - `src.modules.locales.composables.use-dictionary-cell-editor.useDictionaryCellEditor.hasUnsaved.computed() callback.some() callback` (L371-L371) - Function
  - `src.modules.locales.composables.use-dictionary-cell-editor.commitFocused` (L379-L385) - Class
  - `src.modules.locales.composables.use-dictionary-cell-editor.useDictionaryCellEditor.commitFocused.some() callback` (L383-L383) - Function
- `src/modules/notifications/store.ts`
  - `src.modules.notifications.store.useNotificationsInboxStore.defineStore('notifications-inbox') callback.report` (L274-L275) - Class
  - `src.modules.notifications.store.useNotificationsInboxStore.defineStore('notifications-inbox') callback.report.notifyErrorMessages() callback` (L275-L275) - Function
  - `src.modules.notifications.store.defineStore('notifications-inbox') callback.sync` (L312-L324) - Class
- `src/modules/wishlist/store.ts`
  - `src.modules.wishlist.store.useWishlistStore` (L26-L170) - Class
  - `src.modules.wishlist.store.useWishlistStore.defineStore('wishlist') callback` (L26-L170) - Function
  - `src.modules.wishlist.store.useWishlistStore.defineStore('wishlist') callback.replaceItems` (L53-L60) - Class
  - `src.modules.wishlist.store.useWishlistStore.defineStore('wishlist') callback.replaceItems.fetchAny() callback` (L54-L60) - Function
  - `src.modules.wishlist.store.useWishlistStore.defineStore('wishlist') callback.replaceItems.fetchAny() callback.then() callback` (L56-L59) - Function
  - `src.modules.wishlist.store.useWishlistStore.defineStore('wishlist') callback.savedProductIds` (L72-L72) - Class
  - `src.modules.wishlist.store.useWishlistStore.defineStore('wishlist') callback.savedProductIds.computed() callback` (L72-L72) - Function
  - `src.modules.wishlist.store.useWishlistStore.defineStore('wishlist') callback.savedProductIds.computed() callback.items.value.map() callback` (L72-L72) - Function
  - `src.modules.wishlist.store.defineStore('wishlist') callback.fetchWishlist` (L87-L87) - Class
  - `src.modules.wishlist.store.useWishlistStore.defineStore('wishlist') callback.fetchWishlist.replaceItems() callback` (L87-L87) - Function
  - `src.modules.wishlist.store.defineStore('wishlist') callback.ensureWishlist` (L98-L105) - Class
  - `src.modules.wishlist.store.useWishlistStore.defineStore('wishlist') callback.ensureWishlist.catch() callback` (L99-L103) - Function
  - `src.modules.wishlist.store.defineStore('wishlist') callback.addToWishlist` (L114-L115) - Class
  - `src.modules.wishlist.store.useWishlistStore.defineStore('wishlist') callback.addToWishlist.replaceItems() callback` (L115-L115) - Function
  - `src.modules.wishlist.store.defineStore('wishlist') callback.removeFromWishlist` (L123-L124) - Class
  - `src.modules.wishlist.store.useWishlistStore.defineStore('wishlist') callback.removeFromWishlist.replaceItems() callback` (L124-L124) - Function
  - `src.modules.wishlist.store.defineStore('wishlist') callback.moveToCart` (L135-L147) - Class
  - `src.modules.wishlist.store.useWishlistStore.defineStore('wishlist') callback.moveToCart.replaceItems() callback` (L137-L141) - Function
  - `src.modules.wishlist.store.useWishlistStore.defineStore('wishlist') callback.moveToCart.replaceItems() callback.then() callback` (L138-L141) - Function
  - `src.modules.wishlist.store.useWishlistStore.defineStore('wishlist') callback.moveToCart.then() callback` (L142-L145) - Function
  - `src.modules.wishlist.store.useWishlistStore.defineStore('wishlist') callback.moveToCart.then() callback.then() callback` (L145-L145) - Function
  - `src.modules.wishlist.store.useWishlistStore.defineStore('wishlist') callback.useResetOnViewerChange() callback` (L153-L157) - Function

### Address & Task State Stores
A focused slice of the same synchronization contract applied to the address and task domains. It pairs the Zod address schemas (addressText, requiredAddressText) that validate the address state these stores write, with the tasks store whose actions mutate task state, and the addresses store that owns the validated address records. Together they represent the domain-specific state stores that consume the shared take-ticket / claim / reset primitives to keep per-person and per-record writes ordered and era-safe.

**Related Classes/Methods**:

- `src.modules.tasks.store.useTasksStore`:59-244
- `src.modules.addresses.schemas.addressText`:24-25
- `src.modules.addresses.schemas.requiredAddressText`:34-35

**Source Files:**

- `src/modules/addresses/schemas.ts`
  - `src.modules.addresses.schemas.addressText` (L24-L25) - Class
  - `src.modules.addresses.schemas.addressText.error` (L25-L25) - Method
  - `src.modules.addresses.schemas.requiredAddressText` (L34-L35) - Class
  - `src.modules.addresses.schemas.requiredAddressText.error` (L35-L35) - Method
  - `src.modules.addresses.schemas.addressSchema.country.error` (L49-L49) - Method
- `src/modules/addresses/stores/addresses.ts`
  - `src.modules.addresses.stores.addresses.defineStore('addresses') callback.fetchAddresses` (L71-L71) - Class
  - `src.modules.addresses.stores.addresses.defineStore('addresses') callback.addAddress` (L88-L93) - Class
  - `src.modules.addresses.stores.addresses.defineStore('addresses') callback.updateAddress` (L103-L104) - Class
  - `src.modules.addresses.stores.addresses.defineStore('addresses') callback.setDefaultAddress` (L113-L114) - Class
  - `src.modules.addresses.stores.addresses.defineStore('addresses') callback.removeAddress` (L123-L124) - Class
- `src/modules/tasks/store.ts`
  - `src.modules.tasks.store.useTasksStore` (L59-L244) - Class
  - `src.modules.tasks.store.useTasksStore.defineStore('tasks') callback` (L59-L244) - Function
  - `src.modules.tasks.store.useTasksStore.defineStore('tasks') callback.keep` (L131-L137) - Class
  - `src.modules.tasks.store.useTasksStore.defineStore('tasks') callback.keep.then() callback` (L133-L136) - Function
  - `src.modules.tasks.store.defineStore('tasks') callback.loadTask` (L144-L144) - Class
  - `src.modules.tasks.store.useTasksStore.defineStore('tasks') callback.loadTask.keep() callback` (L144-L144) - Function
  - `src.modules.tasks.store.useTasksStore.defineStore('tasks') callback.loadSummary.then() callback` (L152-L155) - Function
  - `src.modules.tasks.store.defineStore('tasks') callback.resolve` (L162-L162) - Class
  - `src.modules.tasks.store.useTasksStore.defineStore('tasks') callback.resolve.keep() callback` (L162-L162) - Function
  - `src.modules.tasks.store.defineStore('tasks') callback.markSpam` (L164-L164) - Class
  - `src.modules.tasks.store.useTasksStore.defineStore('tasks') callback.markSpam.keep() callback` (L164-L164) - Function
  - `src.modules.tasks.store.defineStore('tasks') callback.reopen` (L166-L166) - Class
  - `src.modules.tasks.store.useTasksStore.defineStore('tasks') callback.reopen.keep() callback` (L166-L166) - Function
  - `src.modules.tasks.store.defineStore('tasks') callback.assign` (L168-L168) - Class
  - `src.modules.tasks.store.useTasksStore.defineStore('tasks') callback.assign.keep() callback` (L168-L168) - Function
  - `src.modules.tasks.store.defineStore('tasks') callback.unassign` (L170-L170) - Class
  - `src.modules.tasks.store.useTasksStore.defineStore('tasks') callback.unassign.keep() callback` (L170-L170) - Function
  - `src.modules.tasks.store.defineStore('tasks') callback.addNote` (L172-L177) - Class
  - `src.modules.tasks.store.useTasksStore.defineStore('tasks') callback.addNote.keep() callback` (L173-L176) - Function
  - `src.modules.tasks.store.useTasksStore.defineStore('tasks') callback.addNote.keep() callback.sendKeyed() callback` (L174-L175) - Function
  - `src.modules.tasks.store.defineStore('tasks') callback.submitContact` (L202-L205) - Class
  - `src.modules.tasks.store.useTasksStore.defineStore('tasks') callback.submitContact.fetchAny() callback` (L203-L204) - Function
  - `src.modules.tasks.store.useTasksStore.defineStore('tasks') callback.submitContact.fetchAny() callback.sendKeyed() callback` (L204-L204) - Function
  - `src.modules.tasks.store.useTasksStore.defineStore('tasks') callback.useResetOnViewerChange() callback` (L211-L215) - Function
