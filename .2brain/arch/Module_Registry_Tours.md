---
tags:
  - 2brain
  - 2brain/arch
  - project/target-repo
type: architecture
component: Module_Registry_Tours
---

```mermaid
graph LR
    Cart_Checkout_Tour_Target_Declarations["Cart & Checkout Tour Target Declarations"]
    Tour_Catalogue_Kernel_Registry_Collection["Tour Catalogue & Kernel Registry Collection"]
    Tour_Runtime_Seen_State_Persistence["Tour Runtime & Seen-State Persistence"]
    Cart_Checkout_Tour_Target_Declarations -- "Declares tour steps, definitions, and event targets consumed by registry collection" --> Tour_Catalogue_Kernel_Registry_Collection
    Tour_Catalogue_Kernel_Registry_Collection -- "Supplies ordered step catalogue, visibility filter, and CSS selectors to the tour executor" --> Tour_Runtime_Seen_State_Persistence
    Tour_Runtime_Seen_State_Persistence -- "Queries and highlights data-tour DOM anchors rendered by cart/checkout views" --> Cart_Checkout_Tour_Target_Declarations
    click Cart_Checkout_Tour_Target_Declarations href "./Cart_Checkout_Tour_Target_Declarations.md" "Details"
    click Tour_Catalogue_Kernel_Registry_Collection href "./Tour_Catalogue_Kernel_Registry_Collection.md" "Details"
    click Tour_Runtime_Seen_State_Persistence href "./Tour_Runtime_Seen_State_Persistence.md" "Details"
```

## Details

The kernel module-registry collection layer (tours, audit/event targets) combined with the guided-tours feature (catalogue, use-tour) and its browser-storage persistence of tour-seen state.

### Cart & Checkout Tour Target Declarations [[Expand]](./Cart_Checkout_Tour_Target_Declarations.md)
The cart/checkout domain module acting as the producer side of the registry pattern. It declares the tour steps, audit targets, and event targets that the kernel registry will later collect. The module's composables (stock polling, guest-cart, checkout refusals, line-quantity) and store constitute the functional surface that tours point at — each declared tour step references a DOM anchor or store action within this module. This group also carries the checkout-attempt storage and idempotent call machinery that the tour's checkout step exercises.

**Related Classes/Methods**:

- `src.modules.cart.store.useCartStore`:74-824
- `src.modules.cart.composables.use-cart-stock-poll.useCartStockPoll`:37-136

**Source Files:**

- `src/modules/cart/checkout-attempt-storage.ts`
  - `src.modules.cart.checkout-attempt-storage.CheckoutAttempt` (L23-L36) - Interface
- `src/modules/cart/composables/use-cart-focus-refresh.ts`
  - `src.modules.cart.composables.use-cart-focus-refresh.useCartFocusRefresh` (L17-L45) - Class
  - `src.modules.cart.composables.use-cart-focus-refresh.useCartFocusRefresh.refresh` (L23-L27) - Class
  - `src.modules.cart.composables.use-cart-focus-refresh.useCartFocusRefresh.refresh.catch() callback` (L24-L26) - Function
  - `src.modules.cart.composables.use-cart-focus-refresh.useCartFocusRefresh.onScopeDispose() callback` (L41-L44) - Function
- `src/modules/cart/composables/use-cart-stock-poll.ts`
  - `src.modules.cart.composables.use-cart-stock-poll.useCartStockPoll` (L37-L136) - Class
  - `src.modules.cart.composables.use-cart-stock-poll.useCartStockPoll.stillOwner` (L57-L59) - Class
  - `src.modules.cart.composables.use-cart-stock-poll.useCartStockPoll.stillOwner.computed() callback` (L58-L58) - Function
  - `src.modules.cart.composables.use-cart-stock-poll.watch() callback` (L70-L72) - Function
  - `src.modules.cart.composables.use-cart-stock-poll.useCartStockPoll.tick` (L97-L101) - Class
  - `src.modules.cart.composables.use-cart-stock-poll.useCartStockPoll.tick.catch() callback` (L98-L100) - Function
  - `src.modules.cart.composables.use-cart-stock-poll.useCartStockPoll.watch() callback` (L119-L128) - Function
  - `src.modules.cart.composables.use-cart-stock-poll.useCartStockPoll.onScopeDispose() callback` (L132-L135) - Function
- `src/modules/cart/composables/use-checkout-refusals.ts`
  - `src.modules.cart.composables.use-checkout-refusals.CheckoutRefusalHooks` (L38-L43) - Interface
  - `src.modules.cart.composables.use-checkout-refusals.useCheckoutRefusals.refetchCart` (L132-L136) - Class
  - `src.modules.cart.composables.use-checkout-refusals.refetchCart.then() callback` (L134-L134) - Function
  - `src.modules.cart.composables.use-checkout-refusals.useCheckoutRefusals.refetchCart.then() callback` (L135-L135) - Function
- `src/modules/cart/composables/use-guest-cart.ts`
  - `src.modules.cart.composables.use-guest-cart.useGuestCart` (L25-L133) - Class
  - `src.modules.cart.composables.use-guest-cart.guestQuantity` (L34-L34) - Class
  - `src.modules.cart.composables.use-guest-cart.useGuestCart.guestQuantity.computed() callback` (L34-L34) - Function
  - `src.modules.cart.composables.use-guest-cart.hasGuestLines` (L39-L39) - Class
  - `src.modules.cart.composables.use-guest-cart.useGuestCart.hasGuestLines.computed() callback` (L39-L39) - Function
  - `src.modules.cart.composables.use-guest-cart.useGuestCart.watch() callback` (L46-L48) - Function
  - `src.modules.cart.composables.use-guest-cart.useGuestCart.onScopeDispose() callback` (L63-L63) - Function
- `src/modules/cart/composables/use-line-quantity.ts`
  - `src.modules.cart.composables.use-line-quantity.useLineQuantity.senderFor.send` (L89-L117) - Class
  - `src.modules.cart.composables.use-line-quantity.useLineQuantity.senderFor.send.debounce() callback` (L89-L117) - Function
  - `src.modules.cart.composables.use-line-quantity.useLineQuantity.senderFor.send.debounce() callback.request` (L92-L115) - Class
  - `src.modules.cart.composables.use-line-quantity.useLineQuantity.senderFor.send.debounce() callback.request.then() callback` (L97-L97) - Function
  - `src.modules.cart.composables.use-line-quantity.useLineQuantity.senderFor.send.debounce() callback.request.catch() callback` (L98-L101) - Function
  - `src.modules.cart.composables.use-line-quantity.useLineQuantity.senderFor.send.debounce() callback.request.finally() callback` (L102-L115) - Function
  - `src.modules.cart.composables.use-line-quantity.settle` (L208-L214) - Class
  - `src.modules.cart.composables.use-line-quantity.useLineQuantity.settle.then() callback` (L210-L213) - Function
  - `src.modules.cart.composables.use-line-quantity.useLineQuantity.settle.then() callback.results.some() callback` (L211-L211) - Function
- `src/modules/cart/composables/use-line-warning-text.ts`
  - `src.modules.cart.composables.use-line-warning-text.useLineWarningText` (L17-L32) - Class
  - `src.modules.cart.composables.use-line-warning-text.useLineWarningText.<function>` (L22-L31) - Function
- `src/modules/cart/domain/checkout-errors.ts`
  - `src.modules.cart.domain.checkout-errors.CheckoutShortfallLine` (L17-L22) - Interface
  - `src.modules.cart.domain.checkout-errors.UnavailableCartLine` (L29-L32) - Interface
  - `src.modules.cart.domain.checkout-errors.listDetail` (L152-L161) - Class
  - `src.modules.cart.domain.checkout-errors.listDetail.filter() callback` (L160-L160) - Function
  - `src.modules.cart.domain.checkout-errors.listDetail.map() callback` (L160-L160) - Function
  - `src.modules.cart.domain.checkout-errors.VERDICT_BY_CODE` (L177-L229) - Class
  - `src.modules.cart.domain.checkout-errors.<function>` (L181-L181) - Function
  - `src.modules.cart.domain.checkout-errors.VERDICT_BY_CODE.<function>` (L228-L228) - Function
- `src/modules/cart/domain/guest-cart.ts`
  - `src.modules.cart.domain.guest-cart.GuestCartLine` (L13-L22) - Interface
  - `src.modules.cart.domain.guest-cart.addGuestLine` (L77-L89) - Class
  - `src.modules.cart.domain.guest-cart.addGuestLine.existing` (L83-L83) - Class
  - `src.modules.cart.domain.guest-cart.addGuestLine.existing.lines.find() callback` (L83-L83) - Function
  - `src.modules.cart.domain.guest-cart.addGuestLine.lines.map() callback` (L87-L87) - Function
  - `src.modules.cart.domain.guest-cart.setGuestLineQuantity` (L101-L111) - Class
  - `src.modules.cart.domain.guest-cart.setGuestLineQuantity.lines.map() callback` (L108-L109) - Function
  - `src.modules.cart.domain.guest-cart.removeGuestLines` (L120-L123) - Class
  - `src.modules.cart.domain.guest-cart.removeGuestLines.lines.filter() callback` (L123-L123) - Function
  - `src.modules.cart.domain.guest-cart.subtractGuestLines` (L134-L142) - Class
  - `src.modules.cart.domain.guest-cart.subtractGuestLines.lines.flatMap() callback` (L138-L142) - Function
  - `src.modules.cart.domain.guest-cart.guestCartQuantity` (L149-L150) - Class
  - `src.modules.cart.domain.guest-cart.guestCartQuantity.lines.reduce() callback` (L150-L150) - Function
  - `src.modules.cart.domain.guest-cart.MergeAttempt` (L199-L208) - Interface
- `src/modules/cart/domain/merge-report.ts`
  - `src.modules.cart.domain.merge-report.MergeReportLine` (L14-L35) - Interface
  - `src.modules.cart.domain.merge-report.changedMergeLines` (L52-L70) - Class
  - `src.modules.cart.domain.merge-report.changedMergeLines.lines.flatMap() callback` (L61-L69) - Function
- `src/modules/cart/idempotent-calls.ts`
  - `src.modules.cart.idempotent-calls.sendCheckout` (L62-L75) - Class
  - `src.modules.cart.idempotent-calls.sendCheckout.catch() callback` (L69-L74) - Function
  - `src.modules.cart.idempotent-calls.sendCheckout.catch() callback.then() callback` (L73-L73) - Function
- `src/modules/cart/store.ts`
  - `src.modules.cart.store.useCartStore` (L74-L824) - Class
  - `src.modules.cart.store.useCartStore.defineStore('cart') callback` (L74-L824) - Function
  - `src.modules.cart.store.useCartStore.defineStore('cart') callback.cartItems.computed() callback` (L147-L147) - Function
  - `src.modules.cart.store.useCartStore.defineStore('cart') callback.cartSummary.computed() callback` (L152-L152) - Function
  - `src.modules.cart.store.useCartStore.defineStore('cart') callback.cartShipping.computed() callback` (L158-L158) - Function
  - `src.modules.cart.store.useCartStore.defineStore('cart') callback.noteWarnings.kept` (L215-L217) - Class
  - `src.modules.cart.store.useCartStore.defineStore('cart') callback.noteWarnings.kept.filter() callback` (L216-L216) - Function
  - `src.modules.cart.store.useCartStore.defineStore('cart') callback.addGuestItem.held` (L236-L236) - Class
  - `src.modules.cart.store.useCartStore.defineStore('cart') callback.addGuestItem.held.guestLines.value.find() callback` (L236-L236) - Function
  - `src.modules.cart.store.useCartStore.defineStore('cart') callback.badgeQuantity.computed() callback` (L286-L288) - Function
  - `src.modules.cart.store.useCartStore.defineStore('cart') callback.badgeMoney.computed() callback` (L296-L299) - Function
  - `src.modules.cart.store.useCartStore.defineStore('cart') callback.useResetOnViewerChange() callback` (L316-L330) - Function
  - `src.modules.cart.store.useCartStore.defineStore('cart') callback.fetchSummary.then() callback` (L341-L344) - Function
  - `src.modules.cart.store.useCartStore.defineStore('cart') callback.fetchSummary.catch() callback` (L345-L353) - Function
  - `src.modules.cart.store.defineStore('cart') callback.fetchCart` (L397-L398) - Class
  - `src.modules.cart.store.useCartStore.defineStore('cart') callback.fetchCart.then() callback` (L398-L398) - Function
  - `src.modules.cart.store.useCartStore.defineStore('cart') callback.fetchCart.then() callback.replaceCart() callback` (L398-L398) - Function
  - `src.modules.cart.store.useCartStore.defineStore('cart') callback.pollCart.then() callback` (L424-L428) - Function
  - `src.modules.cart.store.useCartStore.defineStore('cart') callback.pollCart.finally() callback` (L429-L431) - Function
  - `src.modules.cart.store.useCartStore.defineStore('cart') callback.updateCartItem.replaceCart() callback` (L473-L473) - Function
  - `src.modules.cart.store.useCartStore.defineStore('cart') callback.updateCartItem.then() callback` (L473-L476) - Function
  - `src.modules.cart.store.useCartStore.defineStore('cart') callback.setShippingMethod.replaceCart() callback` (L488-L488) - Function
  - `src.modules.cart.store.useCartStore.defineStore('cart') callback.settleFailedCheckout` (L528-L551) - Class
  - `src.modules.cart.store.useCartStore.defineStore('cart') callback.settleFailedCheckout.then() callback` (L547-L547) - Function
  - `src.modules.cart.store.useCartStore.defineStore('cart') callback.rejectFailedCheckout` (L562-L566) - Class
  - `src.modules.cart.store.useCartStore.defineStore('cart') callback.rejectFailedCheckout.then() callback` (L563-L566) - Function
  - `src.modules.cart.store.useCartStore.defineStore('cart') callback.checkout.fetchTracked() callback` (L588-L619) - Function
  - `src.modules.cart.store.useCartStore.defineStore('cart') callback.checkout.fetchTracked() callback.then() callback` (L601-L617) - Function
  - `src.modules.cart.store.useCartStore.defineStore('cart') callback.reorder.replaceCartFrom() callback.sendKeyed() callback` (L631-L632) - Function
  - `src.modules.cart.store.useCartStore.defineStore('cart') callback.reorder.replaceCartFrom() callback` (L634-L634) - Function
  - `src.modules.cart.store.useCartStore.defineStore('cart') callback.mergeGuestCart.then() callback` (L728-L743) - Function
  - `src.modules.cart.store.useCartStore.defineStore('cart') callback.mergeGuestCart.then() callback.second.then() callback` (L735-L742) - Function
  - `src.modules.cart.store.defineStore('cart') callback.seedAfterSignIn` (L757-L789) - Class
  - `src.modules.cart.store.useCartStore.defineStore('cart') callback.seedAfterSignIn.settled` (L774-L777) - Class
  - `src.modules.cart.store.defineStore('cart') callback.seedAfterSignIn.settled.read.then() callback` (L775-L775) - Function
  - `src.modules.cart.store.useCartStore.defineStore('cart') callback.seedAfterSignIn.settled.read.then() callback` (L776-L776) - Function
  - `src.modules.cart.store.useCartStore.defineStore('cart') callback.seedAfterSignIn.settled.then() callback` (L781-L784) - Function
  - `src.modules.cart.store.useCartStore.defineStore('cart') callback.seedAfterSignIn.catch() callback` (L785-L787) - Function
- `src/modules/payments/refund-notice.ts`
  - `src.modules.payments.refund-notice.RefundNotice` (L18-L23) - Interface
- `src/ui/composables/use-server-sort.ts`
  - `src.ui.composables.use-server-sort.ServerSortOptions` (L15-L20) - Interface
  - `src.ui.composables.use-server-sort.ServerSort` (L25-L30) - Interface
  - `src.ui.composables.use-server-sort.useServerSort.sortBy.get` (L61-L61) - Method
  - `src.ui.composables.use-server-sort.useServerSort.sortBy.set` (L62-L62) - Method
  - `src.ui.composables.use-server-sort.useServerSort.choice.get` (L66-L66) - Method
  - `src.ui.composables.use-server-sort.useServerSort.choice.set` (L67-L67) - Method

### Tour Catalogue & Kernel Registry Collection [[Expand]](./Tour_Catalogue_Kernel_Registry_Collection.md)
The kernel/app aggregation layer that collects tour declarations and event targets from all registered modules and organises them into a flat, ordered catalogue of visible steps. collectModuleTours and collectModuleEventTargets iterate the module registry, merge each module's declared tours, and produce the stepsOfTour / visibleSteps arrays consumed by the tour runtime. The group also carries the contract-validation infrastructure (response-schema-map, validate, forms, money, uploads) that the tour steps reference when demonstrating API interactions.

**Related Classes/Methods**:

- `src.kernel.registry.collectModuleTours`:477-478
- `src.kernel.registry.collectModuleEventTargets`:545-548
- `src.app.tours.catalogue.visibleSteps`:126-129
- `src.app.tours.catalogue.stepsOfTour`:110-116
- `src.infrastructure.http.response-schema-map.routesForModules`:132-141

**Source Files:**

- `src/app/tours/catalogue.ts`
  - `src.app.tours.catalogue.stepsOfTour` (L110-L116) - Class
  - `src.app.tours.catalogue.stepsOfTour.steps.filter() callback` (L112-L112) - Function
  - `src.app.tours.catalogue.stepsOfTour.toSorted() callback` (L114-L115) - Function
  - `src.app.tours.catalogue.visibleSteps` (L126-L129) - Class
  - `src.app.tours.catalogue.visibleSteps.steps.filter() callback` (L129-L129) - Function
- `src/app/tours/use-tour.ts`
  - `src.app.tours.use-tour.useTour.driveSteps` (L88-L92) - Class
  - `src.app.tours.use-tour.useTour.driveSteps.map() callback` (L89-L92) - Function
  - `src.app.tours.use-tour.useTour.whenAnchored` (L101-L110) - Class
  - `src.app.tours.use-tour.useTour.whenAnchored.<function>` (L102-L110) - Function
- `src/infrastructure/browser-storage.ts`
  - `src.infrastructure.browser-storage.BROWSER_STORAGE_ITEMS` (L94-L96) - Class
  - `src.infrastructure.browser-storage.BROWSER_STORAGE_ITEMS.BROWSER_STORAGE_DATA.map() callback` (L95-L95) - Function
- `src/infrastructure/http/response-schema-map.ts`
  - `src.infrastructure.http.response-schema-map.routesForModules` (L132-L141) - Class
  - `src.infrastructure.http.response-schema-map.routesForModules.ROUTES.filter() callback` (L137-L140) - Function
  - `src.infrastructure.http.response-schema-map.routesForModules.map() callback` (L141-L141) - Function
  - `src.infrastructure.http.response-schema-map.buildCoreRouteSchemas` (L154-L160) - Class
  - `src.infrastructure.http.response-schema-map.buildCoreRouteSchemas.ROUTES.filter() callback` (L156-L159) - Function
  - `src.infrastructure.http.response-schema-map.buildCoreRouteSchemas.map() callback` (L160-L160) - Function
- `src/infrastructure/http/validate.ts`
  - `src.infrastructure.http.validate.formatContractIssues` (L82-L85) - Class
  - `src.infrastructure.http.validate.formatContractIssues.issues.map() callback` (L85-L85) - Function
- `src/infrastructure/utils/forms.ts`
  - `src.infrastructure.utils.forms.shapeObject` (L107-L120) - Class
  - `src.infrastructure.utils.forms.shapeObject.map() callback` (L116-L117) - Function
  - `src.infrastructure.utils.forms.shapeObject.filter() callback` (L119-L119) - Function
  - `src.infrastructure.utils.forms.toRequestBody` (L168-L180) - Class
  - `src.infrastructure.utils.forms.toRequestBody.then() callback` (L174-L179) - Function
- `src/infrastructure/utils/money.ts`
  - `src.infrastructure.utils.money.sumDecimals` (L97-L103) - Class
  - `src.infrastructure.utils.money.sumDecimals.amounts.reduce() callback` (L100-L100) - Function
- `src/infrastructure/utils/uploads.ts`
  - `src.infrastructure.utils.uploads.imageUploadSchema` (L77-L83) - Class
  - `src.infrastructure.utils.uploads.imageUploadSchema.error` (L81-L81) - Method
- `src/kernel/registry.ts`
  - `src.kernel.registry.collectModuleTours` (L477-L478) - Class
  - `src.kernel.registry.collectModuleTours.appModules.flatMap() callback` (L478-L478) - Function
  - `src.kernel.registry.collectModuleEventTargets` (L545-L548) - Class
  - `src.kernel.registry.collectModuleEventTargets.mergeDeclared('Event target') callback` (L548-L548) - Function
- `src/modules/payments/composables/use-order-refund.ts`
  - `src.modules.payments.composables.use-order-refund.useOrderRefund` (L35-L163) - Class
  - `src.modules.payments.composables.use-order-refund.useOrderRefund.watch() callback` (L60-L62) - Function
  - `src.modules.payments.composables.use-order-refund.useOrderRefund.canRefund.computed() callback` (L70-L70) - Function
  - `src.modules.payments.composables.use-order-refund.useOrderRefund.canRecordLateTransfer.computed() callback` (L75-L75) - Function
  - `src.modules.payments.composables.use-order-refund.useOrderRefund.settleable.computed() callback` (L80-L83) - Function
  - `src.modules.payments.composables.use-order-refund.useOrderRefund.settleable.computed() callback.filter() callback` (L82-L82) - Function
  - `src.modules.payments.composables.use-order-refund.useOrderRefund.refund` (L101-L124) - Method
  - `src.modules.payments.composables.use-order-refund.useOrderRefund.refund.then() callback` (L114-L122) - Function
  - `src.modules.payments.composables.use-order-refund.useOrderRefund.cancelNotice` (L131-L138) - Method
  - `src.modules.payments.composables.use-order-refund.useOrderRefund.settle` (L146-L149) - Method
  - `src.modules.payments.composables.use-order-refund.useOrderRefund.settle.then() callback` (L148-L148) - Function
  - `src.modules.payments.composables.use-order-refund.useOrderRefund.refreshPayment` (L158-L161) - Method
  - `src.modules.payments.composables.use-order-refund.useOrderRefund.refreshPayment.then() callback` (L160-L160) - Function
- `src/modules/payments/composables/use-row-select.ts`
  - `src.modules.payments.composables.use-row-select.useRowSelect` (L16-L33) - Class
  - `src.modules.payments.composables.use-row-select.useRowSelect.watch() callback` (L25-L30) - Function
  - `src.modules.payments.composables.use-row-select.useRowSelect.watch() callback.picked` (L27-L27) - Class
  - `src.modules.payments.composables.use-row-select.useRowSelect.watch() callback.picked.rows.value.find() callback` (L27-L27) - Function
- `src/modules/payments/dispute-hint.ts`
  - `src.modules.payments.dispute-hint.disputeHintFor` (L26-L35) - Class
  - `src.modules.payments.dispute-hint.disputeHintFor.chargebacks` (L31-L31) - Class
  - `src.modules.payments.dispute-hint.disputeHintFor.chargebacks.filter() callback` (L31-L31) - Function
  - `src.modules.payments.dispute-hint.chargebacks.some() callback` (L32-L32) - Function
  - `src.modules.payments.dispute-hint.disputeHintFor.chargebacks.some() callback` (L34-L34) - Function
- `src/modules/payments/schemas.ts`
  - `src.modules.payments.schemas.cancelRefundNoteSchema` (L20-L27) - Class
  - `src.modules.payments.schemas.error` (L23-L23) - Method
  - `src.modules.payments.schemas.cancelRefundNoteSchema.error` (L25-L26) - Method
- `src/modules/payments/store.ts`
  - `src.modules.payments.store.defineStore('payments') callback.fetchMethods` (L106-L112) - Class
  - `src.modules.payments.store.defineStore('payments') callback.rereadAfterFault.then() callback` (L150-L150) - Function
  - `src.modules.payments.store.defineStore('payments') callback.readPayment` (L166-L166) - Class
  - `src.modules.payments.store.defineStore('payments') callback.finishAtProvider` (L229-L245) - Class
  - `src.modules.payments.store.defineStore('payments') callback.settleRefundByHand` (L342-L363) - Class
  - `src.modules.payments.store.defineStore('payments') callback.settleRefundByHand.fetchAny() callback.then() callback` (L348-L348) - Function
  - `src.modules.payments.store.defineStore('payments') callback.cancelRefund` (L378-L400) - Class
  - `src.modules.payments.store.defineStore('payments') callback.cancelRefund.fetchAny() callback.then() callback` (L386-L386) - Function
  - `src.modules.payments.store.defineStore('payments') callback.syncRefunds` (L412-L420) - Class
  - `src.modules.payments.store.defineStore('payments') callback.findOrderIdByReference` (L463-L468) - Class
  - `src.modules.payments.store.defineStore('payments') callback.fetchPaymentsPage` (L514-L524) - Class
  - `src.modules.payments.store.defineStore('payments') callback.fetchAwaitingPage` (L536-L552) - Class
  - `src.modules.payments.store.defineStore('payments') callback.fetchRefundsPage` (L560-L570) - Class
  - `src.modules.payments.store.defineStore('payments') callback.fetchAttention` (L578-L585) - Class

### Tour Runtime & Seen-State Persistence [[Expand]](./Tour_Runtime_Seen_State_Persistence.md)
The execution and persistence layer. use-tour.startTour drives the step-by-step tour interaction (highlight, next, skip, complete). Before starting, it consults readToursEnabled (runtime config) and tour-seen.readKeys (browser-storage) to decide whether the tour has already been shown. On completion, it writes the tour key back through browserStorageFor so the user never sees the same tour twice. The group also contains collectModuleTourDefinitions and collectModuleAuditTargets — the definition-merging callbacks that feed the catalogue in Group 2 — closing the loop from raw module declarations to executable tour objects.

**Related Classes/Methods**:

- `src.infrastructure.tour-seen.readKeys`:55-62
- `src.infrastructure.browser-storage.browserStorageFor`:107-111
- `src.kernel.registry.collectModuleTourDefinitions`:518-521
- `src.infrastructure.runtime-config.readToursEnabled`:69-73

**Source Files:**

- `src/app/tours/use-tour.ts`
  - `src.app.tours.use-tour.startTour` (L119-L164) - Class
  - `src.app.tours.use-tour.useTour.startTour.isActive` (L123-L123) - Method
  - `src.app.tours.use-tour.startTour.then() callback` (L128-L133) - Function
  - `src.app.tours.use-tour.useTour.startTour.then() callback.then() callback` (L132-L132) - Function
  - `src.app.tours.use-tour.useTour.startTour.then() callback` (L135-L159) - Function
  - `src.app.tours.use-tour.useTour.startTour.catch() callback` (L160-L163) - Function
- `src/infrastructure/browser-storage.ts`
  - `src.infrastructure.browser-storage.BrowserStorageItem` (L42-L74) - Interface
  - `src.infrastructure.browser-storage.browserStorageFor` (L107-L111) - Class
  - `src.infrastructure.browser-storage.browserStorageFor.BROWSER_STORAGE_ITEMS.filter() callback` (L111-L111) - Function
- `src/infrastructure/locale-overrides.ts`
  - `src.infrastructure.locale-overrides.mergeRemoteLocales.then() callback.added` (L276-L276) - Class
  - `src.infrastructure.locale-overrides.mergeRemoteLocales.then() callback.added.target.filter() callback` (L276-L276) - Function
- `src/infrastructure/runtime-config.ts`
  - `src.infrastructure.runtime-config.readToursEnabled` (L69-L73) - Function
- `src/infrastructure/tour-seen.ts`
  - `src.infrastructure.tour-seen.readKeys` (L55-L62) - Class
  - `src.infrastructure.tour-seen.readKeys.filter() callback` (L61-L61) - Function
  - `src.infrastructure.tour-seen.keys` (L82-L82) - Class
  - `src.infrastructure.tour-seen.markTourSeen.keys.filter() callback` (L82-L82) - Function
- `src/infrastructure/utils/money.ts`
  - `src.infrastructure.utils.money.sumDecimals.scale` (L98-L98) - Class
  - `src.infrastructure.utils.money.sumDecimals.scale.amounts.map() callback` (L98-L98) - Function
  - `src.infrastructure.utils.money.normalizeAmount.mark` (L176-L176) - Class
  - `src.infrastructure.utils.money.normalizeAmount.mark.parts.find() callback` (L176-L176) - Function
- `src/kernel/registry.ts`
  - `src.kernel.registry.collectModuleAuditTargets` (L509-L510) - Class
  - `src.kernel.registry.collectModuleAuditTargets.mergeDeclared('Audit target type') callback` (L510-L510) - Function
  - `src.kernel.registry.collectModuleTourDefinitions` (L518-L521) - Class
  - `src.kernel.registry.collectModuleTourDefinitions.mergeDeclared('Tour') callback` (L521-L521) - Function
- `src/modules/inventory/composables/use-product-picker.ts`
  - `src.modules.inventory.composables.use-product-picker.ProductPickerOption` (L14-L17) - Interface
  - `src.modules.inventory.composables.use-product-picker.useProductPicker` (L37-L104) - Class
  - `src.modules.inventory.composables.use-product-picker.useProductPicker.runSearch` (L50-L60) - Class
  - `src.modules.inventory.composables.use-product-picker.useProductPicker.runSearch.debounce() callback` (L50-L60) - Function
  - `src.modules.inventory.composables.use-product-picker.useProductPicker.runSearch.debounce() callback.then() callback` (L52-L54) - Function
  - `src.modules.inventory.composables.use-product-picker.useProductPicker.runSearch.debounce() callback.catch() callback` (L59-L59) - Function
  - `src.modules.inventory.composables.use-product-picker.useProductPicker.watch() callback` (L66-L66) - Function
  - `src.modules.inventory.composables.use-product-picker.options` (L72-L78) - Class
  - `src.modules.inventory.composables.use-product-picker.useProductPicker.options.computed() callback` (L72-L78) - Function
  - `src.modules.inventory.composables.use-product-picker.useProductPicker.options.computed() callback.products` (L73-L76) - Class
  - `src.modules.inventory.composables.use-product-picker.useProductPicker.options.computed() callback.products.results.value.every() callback` (L74-L74) - Function
  - `src.modules.inventory.composables.use-product-picker.useProductPicker.options.computed() callback.products.map() callback` (L77-L77) - Function
  - `src.modules.inventory.composables.use-product-picker.pin` (L86-L101) - Class
  - `src.modules.inventory.composables.use-product-picker.useProductPicker.pin.results.value.some() callback` (L87-L87) - Function
  - `src.modules.inventory.composables.use-product-picker.useProductPicker.pin.then() callback` (L93-L95) - Function
  - `src.modules.inventory.composables.use-product-picker.useProductPicker.pin.catch() callback` (L100-L100) - Function
- `src/modules/inventory/composables/use-stock-count.ts`
  - `src.modules.inventory.composables.use-stock-count.useStockCount` (L18-L39) - Class
  - `src.modules.inventory.composables.use-stock-count.watch() callback` (L22-L22) - Function
  - `src.modules.inventory.composables.use-stock-count.useStockCount.watch() callback` (L23-L36) - Function
  - `src.modules.inventory.composables.use-stock-count.useStockCount.watch() callback.then() callback` (L28-L30) - Function
  - `src.modules.inventory.composables.use-stock-count.useStockCount.watch() callback.catch() callback` (L31-L34) - Function
- `src/modules/inventory/composables/use-watch-availability.ts`
  - `src.modules.inventory.composables.use-watch-availability.idBatches` (L30-L33) - Class
  - `src.modules.inventory.composables.use-watch-availability.idBatches.Array.from() callback` (L31-L32) - Function
  - `src.modules.inventory.composables.use-watch-availability.fetchAvailability` (L44-L63) - Class
  - `src.modules.inventory.composables.use-watch-availability.fetchAvailability.due` (L49-L52) - Class
  - `src.modules.inventory.composables.use-watch-availability.fetchAvailability.due.filter() callback` (L49-L52) - Function
  - `src.modules.inventory.composables.use-watch-availability.fetchAvailability.map() callback` (L55-L60) - Function
  - `src.modules.inventory.composables.use-watch-availability.fetchAvailability.map() callback.then() callback` (L56-L60) - Function
  - `src.modules.inventory.composables.use-watch-availability.fetchAvailability.map() callback.then() callback.answered` (L57-L57) - Class
  - `src.modules.inventory.composables.use-watch-availability.fetchAvailability.map() callback.then() callback.answered.items.map() callback` (L57-L57) - Function
  - `src.modules.inventory.composables.use-watch-availability.fetchAvailability.then() callback` (L62-L62) - Function
  - `src.modules.inventory.composables.use-watch-availability.useWatchAvailability` (L72-L112) - Class
  - `src.modules.inventory.composables.use-watch-availability.useWatchAvailability.refresh` (L79-L83) - Class
  - `src.modules.inventory.composables.use-watch-availability.useWatchAvailability.refresh.catch() callback` (L80-L82) - Function
  - `src.modules.inventory.composables.use-watch-availability.useWatchAvailability.useResetOnViewerChange() callback` (L91-L94) - Function
  - `src.modules.inventory.composables.use-watch-availability.useWatchAvailability.onScopeDispose() callback` (L108-L111) - Function
- `src/modules/inventory/domain/preorder-rows.ts`
  - `src.modules.inventory.domain.preorder-rows.PreorderRow` (L13-L24) - Interface
  - `src.modules.inventory.domain.preorder-rows.preorderRows` (L33-L60) - Class
  - `src.modules.inventory.domain.preorder-rows.preorderRows.toSorted() callback` (L55-L58) - Function
