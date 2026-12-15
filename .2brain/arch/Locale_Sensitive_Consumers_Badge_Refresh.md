---
tags:
  - 2brain
  - 2brain/arch
  - project/target-repo
type: architecture
component: Locale_Sensitive_Consumers_Badge_Refresh
---

```mermaid
graph LR
    Badge_Notice_Reactive_Consumers["Badge & Notice Reactive Consumers"]
    Shop_Settings_Reactive_Source["Shop Settings Reactive Source"]
    Orders_Domain_Reactive_State["Orders Domain Reactive State"]
    Badge_Notice_Reactive_Consumers -- "Read-only count projection of the same purchase-holds REST resource" --> Orders_Domain_Reactive_State
    Orders_Domain_Reactive_State -- "Consumes shop currency and minor-units for monetary value formatting" --> Shop_Settings_Reactive_Source
```

## Details

The downstream reactive layer that observes the active locale and refreshes locale-dependent UI state. Includes the kernel-level useBadgeRefresh composable (watches locale changes and re-fetches badge counts), useWorkCount (locale-aware work-item counters), and useInboxNotices (reads inbox-stamped notifications). At the module level, composables like useHeldAccountsBadge, useOrderDocuments, useOrderHero, useAccountPicker, and useAddressCorrectionForm all key their data or labels on the active locale and re-render when it changes. This group represents the effect side of a locale switch: after the engine activates a new locale, these consumers detect the change and update their views.

### Badge & Notice Reactive Consumers
A set of kernel-level composables that wire reactive triggers (viewer change, route change, tab visibility, staff-notice arrival) to badge re-reads, plus the module-level composables that key their data/labels on the active locale and re-render on change. useBadgeRefresh is the shared trigger engine; useWorkCount exposes per-screen open-work counts; useInboxNotices reads inbox-stamped toolkit messages; useHeldAccountsBadgeStore is the concrete badge that plugs into this engine.

**Related Classes/Methods**:

- `src.kernel.use-badge-refresh.useBadgeRefresh`:54-115
- `src.kernel.work-counts.useWorkCount`:29-30
- `src.kernel.inbox-notices.useInboxNotices`:33-42
- `src.modules.orders.held-accounts-badge-store.useHeldAccountsBadgeStore`:20-54

**Source Files:**

- `src/kernel/inbox-notices.ts`
  - `src.kernel.inbox-notices.InboxNotice` (L17-L26) - Interface
  - `src.kernel.inbox-notices.useInboxNotices` (L33-L42) - Class
  - `src.kernel.inbox-notices.useInboxNotices.computed() callback` (L36-L40) - Function
  - `src.kernel.inbox-notices.useInboxNotices.computed() callback.persistentMessages.value.flatMap() callback` (L37-L39) - Function
- `src/kernel/use-badge-refresh.ts`
  - `src.kernel.use-badge-refresh.BadgeRefreshOptions` (L25-L41) - Interface
  - `src.kernel.use-badge-refresh.useBadgeRefresh` (L54-L115) - Class
  - `src.kernel.use-badge-refresh.useBadgeRefresh.refresh` (L67-L78) - Class
  - `src.kernel.use-badge-refresh.useBadgeRefresh.refresh.then() callback` (L70-L72) - Function
  - `src.kernel.use-badge-refresh.useBadgeRefresh.refresh.catch() callback` (L73-L77) - Function
  - `src.kernel.use-badge-refresh.watch() callback` (L86-L89) - Function
  - `src.kernel.use-badge-refresh.useBadgeRefresh.watch() callback` (L99-L101) - Function
  - `src.kernel.use-badge-refresh.useBadgeRefresh.onScopeDispose() callback` (L112-L114) - Function
- `src/kernel/work-counts.ts`
  - `src.kernel.work-counts.useWorkCount` (L29-L30) - Class
  - `src.kernel.work-counts.useWorkCount.computed() callback` (L30-L30) - Function
- `src/modules/orders/composables/use-account-picker.ts`
  - `src.modules.orders.composables.use-account-picker.AccountOption` (L12-L17) - Interface
  - `src.modules.orders.composables.use-account-picker.useAccountPicker.options.computed() callback` (L45-L48) - Function
  - `src.modules.orders.composables.use-account-picker.options` (L45-L49) - Class
  - `src.modules.orders.composables.use-account-picker.useAccountPicker.options.computed() callback.found.value.every() callback` (L46-L46) - Function
  - `src.modules.orders.composables.use-account-picker.useAccountPicker.runSearch` (L57-L67) - Class
  - `src.modules.orders.composables.use-account-picker.useAccountPicker.runSearch.debounce() callback` (L57-L67) - Function
  - `src.modules.orders.composables.use-account-picker.useAccountPicker.runSearch.debounce() callback.then() callback` (L59-L65) - Function
  - `src.modules.orders.composables.use-account-picker.useAccountPicker.runSearch.debounce() callback.then() callback.response.items.map() callback` (L60-L64) - Function
  - `src.modules.orders.composables.use-account-picker.useAccountPicker.runSearch.debounce() callback.catch() callback` (L66-L66) - Function
  - `src.modules.orders.composables.use-account-picker.pick` (L85-L88) - Class
  - `src.modules.orders.composables.use-account-picker.useAccountPicker.pick.options.value.find() callback` (L86-L86) - Function
- `src/modules/orders/composables/use-address-correction-form.ts`
  - `src.modules.orders.composables.use-address-correction-form.AddressCorrectionOptions` (L21-L42) - Interface
  - `src.modules.orders.composables.use-address-correction-form.useAddressCorrectionForm.countryOptions.computed() callback` (L87-L91) - Function
  - `src.modules.orders.composables.use-address-correction-form.countryOptions` (L87-L92) - Class
  - `src.modules.orders.composables.use-address-correction-form.useAddressCorrectionForm.countryOptions.computed() callback.ISO_COUNTRY_CODES.map() callback` (L88-L91) - Function
  - `src.modules.orders.composables.use-address-correction-form.useAddressCorrectionForm.countryOptions.computed() callback.toSorted() callback` (L91-L91) - Function
  - `src.modules.orders.composables.use-address-correction-form.submit` (L109-L121) - Class
  - `src.modules.orders.composables.use-address-correction-form.useAddressCorrectionForm.submit.handleSubmit() callback` (L110-L121) - Function
  - `src.modules.orders.composables.use-address-correction-form.useAddressCorrectionForm.submit.handleSubmit() callback.then() callback` (L114-L117) - Function
  - `src.modules.orders.composables.use-address-correction-form.useAddressCorrectionForm.submit.handleSubmit() callback.catch() callback` (L118-L120) - Function
  - `src.modules.orders.composables.use-address-correction-form.useAddressCorrectionForm.submit.handleSubmit() callback.catch() callback.onUnmapped` (L119-L119) - Method
- `src/modules/orders/composables/use-held-accounts-badge.ts`
  - `src.modules.orders.composables.use-held-accounts-badge.useHeldAccountsBadge` (L19-L37) - Class
  - `src.modules.orders.composables.use-held-accounts-badge.useHeldAccountsBadge.readerId.computed() callback` (L27-L28) - Function
  - `src.modules.orders.composables.use-held-accounts-badge.useHeldAccountsBadge.read` (L30-L30) - Method
  - `src.modules.orders.composables.use-held-accounts-badge.useHeldAccountsBadge.clear` (L31-L33) - Method
- `src/modules/orders/composables/use-order-documents.ts`
  - `src.modules.orders.composables.use-order-documents.invoiceAvailable` (L36-L36) - Class
  - `src.modules.orders.composables.use-order-documents.viewInvoice` (L91-L97) - Class
  - `src.modules.orders.composables.use-order-documents.useOrderDocuments.loadCreditNotes` (L127-L140) - Class
  - `src.modules.orders.composables.use-order-documents.useOrderDocuments.loadCreditNotes.then() callback` (L134-L136) - Function
  - `src.modules.orders.composables.use-order-documents.useOrderDocuments.loadCreditNotes.catch() callback` (L137-L139) - Function
  - `src.modules.orders.composables.use-order-documents.downloadCreditNote` (L166-L179) - Class
- `src/modules/orders/composables/use-order-hero.ts`
  - `src.modules.orders.composables.use-order-hero.heroTitle` (L33-L33) - Class
  - `src.modules.orders.composables.use-order-hero.useOrderHero.heroTitle.computed() callback` (L33-L33) - Function
  - `src.modules.orders.composables.use-order-hero.heroDescription` (L39-L43) - Class
  - `src.modules.orders.composables.use-order-hero.useOrderHero.heroDescription.computed() callback` (L39-L43) - Function
  - `src.modules.orders.composables.use-order-hero.orderStatus` (L48-L51) - Class
  - `src.modules.orders.composables.use-order-hero.useOrderHero.orderStatus.computed() callback` (L48-L51) - Function
- `src/modules/orders/held-accounts-badge-store.ts`
  - `src.modules.orders.held-accounts-badge-store.useHeldAccountsBadgeStore` (L20-L54) - Class
  - `src.modules.orders.held-accounts-badge-store.useHeldAccountsBadgeStore.defineStore('held-accounts-badge') callback` (L20-L54) - Function
  - `src.modules.orders.held-accounts-badge-store.useHeldAccountsBadgeStore.defineStore('held-accounts-badge') callback.loadReviewTotal.fetchAny() callback` (L43-L43) - Function
  - `src.modules.orders.held-accounts-badge-store.useHeldAccountsBadgeStore.defineStore('held-accounts-badge') callback.loadReviewTotal.then() callback` (L49-L51) - Function
- `src/modules/orders/purchase-holds-store.ts`
  - `src.modules.orders.purchase-holds-store.refreshBadge` (L20-L23) - Class
  - `src.modules.orders.purchase-holds-store.refreshBadge.catch() callback` (L23-L23) - Function
  - `src.modules.orders.purchase-holds-store.usePurchaseHoldsStore` (L28-L109) - Class
  - `src.modules.orders.purchase-holds-store.usePurchaseHoldsStore.defineStore('purchase-holds') callback` (L28-L109) - Function
  - `src.modules.orders.purchase-holds-store.usePurchaseHoldsStore.defineStore('purchase-holds') callback.load.then() callback` (L66-L69) - Function
  - `src.modules.orders.purchase-holds-store.usePurchaseHoldsStore.defineStore('purchase-holds') callback.load.finally() callback` (L70-L72) - Function
  - `src.modules.orders.purchase-holds-store.usePurchaseHoldsStore.defineStore('purchase-holds') callback.placeHold.then() callback` (L83-L84) - Function
  - `src.modules.orders.purchase-holds-store.usePurchaseHoldsStore.defineStore('purchase-holds') callback.placeHold.then() callback.then() callback` (L84-L84) - Function
  - `src.modules.orders.purchase-holds-store.usePurchaseHoldsStore.defineStore('purchase-holds') callback.liftHold.then() callback` (L95-L96) - Function
  - `src.modules.orders.purchase-holds-store.usePurchaseHoldsStore.defineStore('purchase-holds') callback.liftHold.then() callback.then() callback` (L96-L96) - Function
  - `src.modules.orders.purchase-holds-store.usePurchaseHoldsStore.defineStore('purchase-holds') callback.useResetOnViewerChange() callback` (L104-L106) - Function
- `src/modules/shop-tasks/composables/use-shop-work-feed.ts`
  - `src.modules.shop-tasks.composables.use-shop-work-feed.useShopWorkFeed` (L15-L35) - Class
  - `src.modules.shop-tasks.composables.use-shop-work-feed.useShopWorkFeed.readerId.computed() callback` (L21-L27) - Function
  - `src.modules.shop-tasks.composables.use-shop-work-feed.readerId` (L21-L28) - Class
  - `src.modules.shop-tasks.composables.use-shop-work-feed.useShopWorkFeed.read` (L32-L32) - Method
- `src/modules/shop-tasks/store.ts`
  - `src.modules.shop-tasks.store.useShopTasksStore` (L20-L48) - Class
  - `src.modules.shop-tasks.store.useShopTasksStore.defineStore('shop-tasks') callback` (L20-L48) - Function
  - `src.modules.shop-tasks.store.useShopTasksStore.defineStore('shop-tasks') callback.loadSummary.fetchAny() callback` (L37-L37) - Function
  - `src.modules.shop-tasks.store.useShopTasksStore.defineStore('shop-tasks') callback.loadSummary.then() callback` (L42-L45) - Function
- `src/modules/tasks/composables/use-task-badge.ts`
  - `src.modules.tasks.composables.use-task-badge.useTaskNoticeCount` (L28-L34) - Class
  - `src.modules.tasks.composables.use-task-badge.useTaskNoticeCount.computed() callback` (L32-L32) - Function
  - `src.modules.tasks.composables.use-task-badge.useTaskNoticeCount.computed() callback.notices.value.filter() callback` (L32-L32) - Function
  - `src.modules.tasks.composables.use-task-badge.useTaskBadge` (L41-L78) - Class
  - `src.modules.tasks.composables.use-task-badge.useTaskBadge.readerId.computed() callback` (L57-L58) - Function
  - `src.modules.tasks.composables.use-task-badge.useTaskBadge.readerId` (L57-L59) - Class
  - `src.modules.tasks.composables.use-task-badge.watch() callback` (L63-L66) - Function
  - `src.modules.tasks.composables.use-task-badge.useTaskBadge.watch() callback` (L71-L73) - Function
  - `src.modules.tasks.composables.use-task-badge.useTaskBadge.computed() callback` (L75-L76) - Function
- `src/modules/webhooks/badge-store.ts`
  - `src.modules.webhooks.badge-store.useWebhooksBadgeStore` (L20-L54) - Class
  - `src.modules.webhooks.badge-store.useWebhooksBadgeStore.defineStore('webhooks-badge') callback` (L20-L54) - Function
  - `src.modules.webhooks.badge-store.useWebhooksBadgeStore.defineStore('webhooks-badge') callback.loadAutoDisabledTotal.fetchAny() callback` (L43-L43) - Function
  - `src.modules.webhooks.badge-store.useWebhooksBadgeStore.defineStore('webhooks-badge') callback.loadAutoDisabledTotal.then() callback` (L49-L51) - Function
- `src/modules/webhooks/composables/use-auto-disabled-badge.ts`
  - `src.modules.webhooks.composables.use-auto-disabled-badge.useAutoDisabledBadge` (L19-L37) - Class
  - `src.modules.webhooks.composables.use-auto-disabled-badge.useAutoDisabledBadge.readerId.computed() callback` (L27-L28) - Function
  - `src.modules.webhooks.composables.use-auto-disabled-badge.useAutoDisabledBadge.read` (L30-L30) - Method
  - `src.modules.webhooks.composables.use-auto-disabled-badge.useAutoDisabledBadge.clear` (L31-L33) - Method
- `src/modules/webhooks/domain/event-options.ts`
  - `src.modules.webhooks.domain.event-options.isStreamLocked` (L27-L33) - Class
  - `src.modules.webhooks.domain.event-options.isStreamLocked.catalogue.some() callback` (L32-L32) - Function
- `src/modules/webhooks/schemas.ts`
  - `src.modules.webhooks.schemas.webhookUrlSchema` (L25-L32) - Class
  - `src.modules.webhooks.schemas.webhookUrlSchema.error` (L31-L31) - Method
  - `src.modules.webhooks.schemas.webhookEventTypesSchema` (L38-L40) - Class
  - `src.modules.webhooks.schemas.webhookEventTypesSchema.error` (L40-L40) - Method
  - `src.modules.webhooks.schemas.webhookCreateSchema.description.error` (L51-L51) - Method
- `src/modules/webhooks/store.ts`
  - `src.modules.webhooks.store.defineStore('webhooks') callback.createSecret` (L206-L215) - Class
  - `src.modules.webhooks.store.defineStore('webhooks') callback.removeSecret` (L227-L237) - Class
  - `src.modules.webhooks.store.defineStore('webhooks') callback.removeSecret.fetchAnySubscriptions() callback.then() callback` (L231-L231) - Function
  - `src.modules.webhooks.store.defineStore('webhooks') callback.enableSubscription` (L246-L254) - Class
  - `src.modules.webhooks.store.defineStore('webhooks') callback.disableSubscription` (L261-L269) - Class

### Shop Settings Reactive Source
The single reactive source of shop-level settings, read once from GET /shop and held in module-level refs. Exposes shopCurrency, shopMinorUnits, shipToCountries, backorderPromiseDays, and shopTimeZone as computed refs, plus a single-flight loadShop loader and a resetShop test hook. Consumers that only label a figure read the computed refs; consumers that must render wait on loadShop. Deliberately returns empty/undefined rather than a guessed default so a wrong price is never silently rendered.

**Related Classes/Methods**:

- `src.modules.shop.shop.loadShop`:68-80
- `src.modules.shop.shop.shopCurrency`
- `src.modules.shop.shop.shipToCountries`
- `src.modules.shop.shop.shopMinorUnits`

**Source Files:**

- `src/modules/shop/shop.ts`
  - `src.modules.shop.shop.shopCurrency` (L34-L34) - Class
  - `src.modules.shop.shop.shopCurrency.computed() callback` (L34-L34) - Function
  - `src.modules.shop.shop.shopMinorUnits` (L40-L40) - Class
  - `src.modules.shop.shop.shopMinorUnits.computed() callback` (L40-L40) - Function
  - `src.modules.shop.shop.shipToCountries` (L46-L46) - Class
  - `src.modules.shop.shop.shipToCountries.computed() callback` (L46-L46) - Function
  - `src.modules.shop.shop.backorderPromiseDays` (L52-L52) - Class
  - `src.modules.shop.shop.backorderPromiseDays.computed() callback` (L52-L52) - Function
  - `src.modules.shop.shop.shopTimeZone` (L59-L59) - Class
  - `src.modules.shop.shop.shopTimeZone.computed() callback` (L59-L59) - Function
  - `src.modules.shop.shop.loadShop` (L68-L80) - Class
  - `src.modules.shop.shop.loadShop.then() callback` (L70-L73) - Function
  - `src.modules.shop.shop.loadShop.catch() callback` (L74-L78) - Function

### Orders Domain Reactive State
The orders-domain reactive state that the badge and form consumers ultimately render. Comprises the purchase-holds Pinia store (load, placeHold, liftHold) backing the held-accounts badge; the reorder domain logic (ReorderOutcome, ReorderedOrderLine, reorderOutcome.nameOf); the timeline domain (DETAILS) driving order-status presentation; and Zod schemas (addressText, requiredAddressText, userId) whose locale-aware error messages feed the address-correction form.

**Related Classes/Methods**:

- `src.modules.orders.domain.reorder.ReorderOutcome`:21-26
- `src.modules.orders.domain.timeline.DETAILS`:221-271
- `src.modules.orders.schemas.requiredAddressText`:55-56

**Source Files:**

- `src/modules/orders/domain/reorder.ts`
  - `src.modules.orders.domain.reorder.ReorderedOrderLine` (L13-L16) - Interface
  - `src.modules.orders.domain.reorder.ReorderOutcome` (L21-L26) - Interface
  - `src.modules.orders.domain.reorder.reorderOutcome.nameOf` (L40-L42) - Class
  - `src.modules.orders.domain.reorder.reorderOutcome.nameOf.orderLines.map() callback` (L41-L41) - Function
- `src/modules/orders/domain/timeline.ts`
  - `src.modules.orders.domain.timeline.DETAILS` (L221-L271) - Class
  - `src.modules.orders.domain.timeline.DETAILS.paid` (L222-L224) - Method
  - `src.modules.orders.domain.timeline.DETAILS.delivered` (L225-L227) - Method
  - `src.modules.orders.domain.timeline.DETAILS.canceled` (L228-L231) - Method
  - `src.modules.orders.domain.timeline.DETAILS.refund_failed` (L236-L244) - Method
  - `src.modules.orders.domain.timeline.DETAILS.shipment_shipped` (L247-L250) - Method
  - `src.modules.orders.domain.timeline.DETAILS.shipment_delivered` (L251-L253) - Method
  - `src.modules.orders.domain.timeline.DETAILS.shipment_lost` (L254-L257) - Method
  - `src.modules.orders.domain.timeline.DETAILS.fulfillment_held` (L258-L260) - Method
  - `src.modules.orders.domain.timeline.DETAILS.invoice_corrected` (L265-L268) - Method
- `src/modules/orders/purchase-holds-store.ts`
  - `src.modules.orders.purchase-holds-store.defineStore('purchase-holds') callback.load` (L59-L73) - Class
  - `src.modules.orders.purchase-holds-store.defineStore('purchase-holds') callback.placeHold` (L82-L85) - Class
  - `src.modules.orders.purchase-holds-store.defineStore('purchase-holds') callback.liftHold` (L94-L97) - Class
- `src/modules/orders/schemas.ts`
  - `src.modules.orders.schemas.ordersSchema.email.error` (L30-L30) - Method
  - `src.modules.orders.schemas.addressText` (L43-L47) - Class
  - `src.modules.orders.schemas.addressText.error` (L47-L47) - Method
  - `src.modules.orders.schemas.requiredAddressText` (L55-L56) - Class
  - `src.modules.orders.schemas.requiredAddressText.error` (L56-L56) - Method
  - `src.modules.orders.schemas.shippingAddressCorrectionSchema.country.error` (L71-L71) - Method
  - `src.modules.orders.schemas.billingAddressCorrectionSchema.vatNumber.refine() callback` (L82-L84) - Function
  - `src.modules.orders.schemas.billingAddressCorrectionSchema.vatNumber.error` (L85-L85) - Method
  - `src.modules.orders.schemas.orderCreateSchema.email.error` (L95-L95) - Method
  - `src.modules.orders.schemas.orderCreateSchema.items.error` (L103-L103) - Method
  - `src.modules.orders.schemas.userId.error` (L112-L112) - Method
  - `src.modules.orders.schemas.orderCreateForAccountSchema.userId.error` (L113-L113) - Method
