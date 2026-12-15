---
tags:
  - 2brain
  - 2brain/arch
  - project/target-repo
type: architecture
component: Idempotency_Error_Contract_Primitives
---

```mermaid
graph LR
    Request_Semantics_Contract_Surface_Idempotency_Error_Slot_Vocabulary_["Request-Semantics Contract Surface (Idempotency, Error & Slot Vocabulary)"]
    Payments_Write_Settlement_Context["Payments Write-Settlement Context"]
    Inventory_Stock_Mutation_Context["Inventory Stock-Mutation Context"]
    Payments_Write_Settlement_Context -- "calls" --> Request_Semantics_Contract_Surface_Idempotency_Error_Slot_Vocabulary_
    Inventory_Stock_Mutation_Context -- "calls" --> Request_Semantics_Contract_Surface_Idempotency_Error_Slot_Vocabulary_
```

## Details

The foundational request-semantics layer that every guarded write in the app passes through. It mints and settles Idempotency-Key headers per user intent, normalizes backend error responses into a typed AnsweredRejection shape with hasErrorCode predicates, and exposes the kernel slot-name vocabulary and UI type primitives that modules import as their shared contract surface. The sendKeyed helper is the single choke-point where send-then-settle pairing lives, ensuring a key is never reused after an answer.

### Request-Semantics Contract Surface (Idempotency, Error & Slot Vocabulary)
The shared, module-agnostic contract layer. It mints and settles Idempotency-Key headers per user intent (IdempotencyKeyKeeper, useIdempotencyKey, useIdempotencyKeys, and the sendKeyed send-then-settle choke-point), normalizes backend rejections into the typed AnsweredRejection shape with hasErrorCode/keepsIdempotencyKey predicates, and exposes the kernel slot-name registry (SlotNames) plus UI type primitives (DetailFieldRow, ThemeColor) and the shell's AppNavItem shape. This is the single surface every domain module imports as its shared contract — the architectural anchor of the subsystem.

**Related Classes/Methods**:

- `src.infrastructure.http.idempotency.IdempotencyKeyKeeper`:19-36
- `src.infrastructure.http.idempotency.sendKeyed`:104-118

**Source Files:**

- `src/app/components/app-nav-item.ts`
  - `src.app.components.app-nav-item.AppNavItem` (L15-L49) - Interface
- `src/infrastructure/http/idempotency.ts`
  - `src.infrastructure.http.idempotency.IdempotencyKeyKeeper` (L19-L36) - Interface
  - `src.infrastructure.http.idempotency.useIdempotencyKey` (L45-L62) - Class
  - `src.infrastructure.http.idempotency.useIdempotencyKey.withKey` (L53-L57) - Method
  - `src.infrastructure.http.idempotency.useIdempotencyKey.settle` (L58-L60) - Method
  - `src.infrastructure.http.idempotency.IdempotencyKeysBySubject` (L65-L73) - Interface
  - `src.infrastructure.http.idempotency.useIdempotencyKeys` (L82-L92) - Class
  - `src.infrastructure.http.idempotency.useIdempotencyKeys.forSubject` (L86-L90) - Method
  - `src.infrastructure.http.idempotency.sendKeyed` (L104-L118) - Class
  - `src.infrastructure.http.idempotency.then() callback` (L110-L113) - Function
  - `src.infrastructure.http.idempotency.sendKeyed.then() callback` (L114-L117) - Function
- `src/kernel/slots.ts`
  - `src.kernel.slots.SlotNames` (L25-L60) - Interface
- `src/modules/cart/domain/checkout-attempt.ts`
  - `src.modules.cart.domain.checkout-attempt.checkoutFingerprint.lines.map() callback` (L27-L27) - Function
- `src/modules/cart/store.ts`
  - `src.modules.cart.store.useCartStore.defineStore('cart') callback.fetchTracked` (L128-L137) - Class
  - `src.modules.cart.store.useCartStore.defineStore('cart') callback.fetchTracked.finally() callback` (L133-L136) - Function
  - `src.modules.cart.store.defineStore('cart') callback.cartItems` (L147-L147) - Class
  - `src.modules.cart.store.defineStore('cart') callback.cartSummary` (L152-L152) - Class
  - `src.modules.cart.store.defineStore('cart') callback.cartShipping` (L158-L158) - Class
  - `src.modules.cart.store.defineStore('cart') callback.badgeQuantity` (L285-L289) - Class
  - `src.modules.cart.store.defineStore('cart') callback.badgeMoney` (L296-L300) - Class
  - `src.modules.cart.store.defineStore('cart') callback.fetchSummary` (L338-L354) - Class
  - `src.modules.cart.store.useCartStore.defineStore('cart') callback.replaceCartFrom` (L371-L381) - Class
  - `src.modules.cart.store.useCartStore.defineStore('cart') callback.replaceCartFrom.fetchTracked() callback` (L375-L381) - Function
  - `src.modules.cart.store.useCartStore.defineStore('cart') callback.replaceCartFrom.fetchTracked() callback.then() callback` (L377-L380) - Function
  - `src.modules.cart.store.useCartStore.defineStore('cart') callback.replaceCart` (L389-L390) - Class
  - `src.modules.cart.store.useCartStore.defineStore('cart') callback.replaceCart.replaceCartFrom() callback` (L390-L390) - Function
  - `src.modules.cart.store.defineStore('cart') callback.pollCart` (L417-L432) - Class
  - `src.modules.cart.store.useCartStore.defineStore('cart') callback.addCartItemAction` (L455-L463) - Class
  - `src.modules.cart.store.useCartStore.defineStore('cart') callback.addCartItemAction.replaceCart() callback` (L456-L459) - Function
  - `src.modules.cart.store.useCartStore.defineStore('cart') callback.addCartItemAction.replaceCart() callback.sendKeyed() callback` (L457-L458) - Function
  - `src.modules.cart.store.useCartStore.defineStore('cart') callback.addCartItemAction.then() callback` (L460-L463) - Function
  - `src.modules.cart.store.defineStore('cart') callback.updateCartItem` (L472-L476) - Class
  - `src.modules.cart.store.defineStore('cart') callback.setShippingMethod` (L487-L488) - Class
  - `src.modules.cart.store.useCartStore.defineStore('cart') callback.removeCartItemAction` (L496-L500) - Class
  - `src.modules.cart.store.useCartStore.defineStore('cart') callback.removeCartItemAction.replaceCart() callback` (L497-L497) - Function
  - `src.modules.cart.store.useCartStore.defineStore('cart') callback.removeCartItemAction.then() callback` (L497-L500) - Function
  - `src.modules.cart.store.useCartStore.defineStore('cart') callback.clearCartAction` (L508-L512) - Class
  - `src.modules.cart.store.useCartStore.defineStore('cart') callback.clearCartAction.replaceCart() callback` (L509-L509) - Function
  - `src.modules.cart.store.useCartStore.defineStore('cart') callback.clearCartAction.then() callback` (L509-L512) - Function
  - `src.modules.cart.store.defineStore('cart') callback.settleFailedCheckout.then() callback` (L538-L538) - Function
  - `src.modules.cart.store.defineStore('cart') callback.checkout` (L587-L619) - Class
  - `src.modules.cart.store.useCartStore.defineStore('cart') callback.sendMerge` (L646-L677) - Class
  - `src.modules.cart.store.useCartStore.defineStore('cart') callback.sendMerge.fetchTracked() callback` (L647-L677) - Function
  - `src.modules.cart.store.useCartStore.defineStore('cart') callback.sendMerge.fetchTracked() callback.then() callback` (L650-L659) - Function
  - `src.modules.cart.store.useCartStore.defineStore('cart') callback.sendMerge.fetchTracked() callback.catch() callback` (L660-L676) - Function
  - `src.modules.cart.store.defineStore('cart') callback.mergeGuestCart` (L713-L744) - Class
  - `src.modules.cart.store.defineStore('cart') callback.mergeGuestCart.then() callback` (L722-L726) - Function
  - `src.modules.cart.store.useCartStore.defineStore('cart') callback.seedAfterSignIn.read` (L760-L772) - Class
  - `src.modules.cart.store.useCartStore.defineStore('cart') callback.seedAfterSignIn.read.catch() callback` (L761-L771) - Function
- `src/modules/delivery/composables/use-preorder-summaries.ts`
  - `src.modules.delivery.composables.use-preorder-summaries.usePreorderSummaries.summaries.computed() callback` (L22-L22) - Function
- `src/modules/delivery/store.ts`
  - `src.modules.delivery.store.defineStore('delivery') callback.fetchPreorderBoard` (L135-L145) - Class
  - `src.modules.delivery.store.defineStore('delivery') callback.fetchPreorderSummaries` (L152-L169) - Class
  - `src.modules.delivery.store.defineStore('delivery') callback.fetchMethods` (L177-L184) - Class
  - `src.modules.delivery.store.defineStore('delivery') callback.fetchFulfillmentForOrder` (L221-L221) - Class
  - `src.modules.delivery.store.defineStore('delivery') callback.process` (L231-L232) - Class
  - `src.modules.delivery.store.useDeliveryStore.defineStore('delivery') callback.failKeyedWrite.orderId` (L250-L252) - Class
  - `src.modules.delivery.store.useDeliveryStore.defineStore('delivery') callback.failKeyedWrite.orderId.fulfillmentOrders.value.find() callback` (L251-L251) - Function
  - `src.modules.delivery.store.useDeliveryStore.defineStore('delivery') callback.failKeyedWrite.reread` (L257-L260) - Class
  - `src.modules.delivery.store.useDeliveryStore.defineStore('delivery') callback.failKeyedWrite.reread.catch() callback` (L260-L260) - Function
  - `src.modules.delivery.store.useDeliveryStore.defineStore('delivery') callback.failKeyedWrite.reread.then() callback` (L261-L263) - Function
  - `src.modules.delivery.store.defineStore('delivery') callback.ship` (L275-L286) - Class
  - `src.modules.delivery.store.defineStore('delivery') callback.ship.fetchAny() callback.then() callback` (L279-L282) - Function
  - `src.modules.delivery.store.defineStore('delivery') callback.fulfill` (L294-L305) - Class
  - `src.modules.delivery.store.defineStore('delivery') callback.fulfill.fetchAny() callback.then() callback` (L298-L301) - Function
  - `src.modules.delivery.store.defineStore('delivery') callback.hold` (L314-L315) - Class
  - `src.modules.delivery.store.defineStore('delivery') callback.release` (L324-L325) - Class
  - `src.modules.delivery.store.defineStore('delivery') callback.deliver` (L334-L335) - Class
  - `src.modules.delivery.store.defineStore('delivery') callback.markLost` (L345-L346) - Class
  - `src.modules.delivery.store.defineStore('delivery') callback.editTracking` (L355-L356) - Class
- `src/modules/locales/schemas.ts`
  - `src.modules.locales.schemas.tag.error` (L46-L46) - Method
  - `src.modules.locales.schemas.localesLanguageSchema.tag.error` (L48-L48) - Method
  - `src.modules.locales.schemas.name.error` (L51-L51) - Method
  - `src.modules.locales.schemas.localesLanguageSchema.name.error` (L52-L52) - Method
  - `src.modules.locales.schemas.nativeName.error` (L55-L55) - Method
  - `src.modules.locales.schemas.localesLanguageSchema.nativeName.error` (L57-L57) - Method
  - `src.modules.locales.schemas.localesEntrySchema.app.error` (L84-L84) - Method
  - `src.modules.locales.schemas.localesEntrySchema.key.error` (L85-L85) - Method
  - `src.modules.locales.schemas.localesEntrySchema.value.error` (L86-L86) - Method
- `src/modules/notes/domain/publication.ts`
  - `src.modules.notes.domain.publication.Publication` (L21-L26) - Interface
- `src/modules/notes/module.ts`
  - `src.modules.notes.module.'@/infrastructure/utils/logger.ts'.LogScopes` (L25-L27) - Interface
- `src/modules/notes/provided.ts`
  - `src.modules.notes.provided.ProvidedNote` (L19-L26) - Interface
- `src/modules/notifications/types.ts`
  - `src.modules.notifications.types.InboxItem` (L13-L44) - Interface
- `src/modules/orders/domain/reorder.ts`
  - `src.modules.orders.domain.reorder.reorderOutcome.named` (L43-L46) - Class
  - `src.modules.orders.domain.reorder.reorderOutcome.named.results.filter() callback` (L45-L45) - Function
  - `src.modules.orders.domain.reorder.reorderOutcome.named.map() callback` (L46-L46) - Function
- `src/modules/orders/domain/timeline.ts`
  - `src.modules.orders.domain.timeline.TimelineTools` (L33-L44) - Interface
  - `src.modules.orders.domain.timeline.TimelineLine` (L49-L54) - Interface
  - `src.modules.orders.domain.timeline.describeTimelineEntry.parts` (L299-L301) - Class
  - `src.modules.orders.domain.timeline.describeTimelineEntry.parts.filter() callback` (L300-L300) - Function
- `src/modules/orders/store.ts`
  - `src.modules.orders.store.addNote` (L167-L170) - Class
  - `src.modules.orders.store.addNote.sendKeyed() callback` (L168-L169) - Function
  - `src.modules.orders.store.listCreditNotes` (L200-L201) - Class
  - `src.modules.orders.store.listCreditNotes.then() callback` (L201-L201) - Function
- `src/modules/products/availability.ts`
  - `src.modules.products.availability.AvailabilityEntry` (L27-L30) - Interface
- `src/modules/products/domain/line-status.ts`
  - `src.modules.products.domain.line-status.LineFacts` (L22-L48) - Interface
- `src/modules/products/module.ts`
  - `src.modules.products.module.'@/kernel/slots'.SlotNames` (L20-L39) - Interface
- `src/modules/returns/schemas.ts`
  - `src.modules.returns.schemas.declineReasonSchema.refine() callback` (L30-L30) - Function
  - `src.modules.returns.schemas.declineReasonSchema` (L30-L32) - Class
  - `src.modules.returns.schemas.declineReasonSchema.error` (L31-L31) - Method
  - `src.modules.returns.schemas.declineMessageSchema` (L38-L46) - Class
  - `src.modules.returns.schemas.declineMessageSchema.error` (L42-L45) - Method
  - `src.modules.returns.schemas.cancelNoteSchema` (L64-L72) - Class
  - `src.modules.returns.schemas.cancelNoteSchema.error` (L68-L71) - Method
- `src/modules/returns/store.ts`
  - `src.modules.returns.store.useReturnsStore` (L46-L250) - Class
  - `src.modules.returns.store.useReturnsStore.defineStore('returns') callback` (L46-L250) - Function
  - `src.modules.returns.store.defineStore('returns') callback.openReturn` (L112-L121) - Class
  - `src.modules.returns.store.useReturnsStore.defineStore('returns') callback.openReturn.fetchAny() callback` (L113-L116) - Function
  - `src.modules.returns.store.useReturnsStore.defineStore('returns') callback.openReturn.fetchAny() callback.sendKeyed() callback` (L114-L115) - Function
  - `src.modules.returns.store.useReturnsStore.defineStore('returns') callback.openReturn.then() callback` (L117-L121) - Function
  - `src.modules.returns.store.defineStore('returns') callback.fetchOrderReturns` (L132-L135) - Class
  - `src.modules.returns.store.useReturnsStore.defineStore('returns') callback.fetchOrderReturns.fetchAny() callback` (L133-L133) - Function
  - `src.modules.returns.store.useReturnsStore.defineStore('returns') callback.fetchOrderReturns.then() callback` (L134-L134) - Function
  - `src.modules.returns.store.defineStore('returns') callback.fetchReturnOptions` (L145-L146) - Class
  - `src.modules.returns.store.useReturnsStore.defineStore('returns') callback.fetchReturnOptions.fetchAny() callback` (L146-L146) - Function
  - `src.modules.returns.store.defineStore('returns') callback.approve` (L154-L154) - Class
  - `src.modules.returns.store.useReturnsStore.defineStore('returns') callback.approve.updateTarget() callback` (L154-L154) - Function
  - `src.modules.returns.store.defineStore('returns') callback.decline` (L165-L170) - Class
  - `src.modules.returns.store.useReturnsStore.defineStore('returns') callback.decline.updateTarget() callback` (L167-L167) - Function
  - `src.modules.returns.store.defineStore('returns') callback.receive` (L180-L188) - Class
  - `src.modules.returns.store.useReturnsStore.defineStore('returns') callback.receive.updateTarget() callback` (L182-L185) - Function
  - `src.modules.returns.store.useReturnsStore.defineStore('returns') callback.receive.updateTarget() callback.sendKeyed() callback` (L183-L184) - Function
  - `src.modules.returns.store.defineStore('returns') callback.recordProof` (L198-L199) - Class
  - `src.modules.returns.store.useReturnsStore.defineStore('returns') callback.recordProof.updateTarget() callback` (L199-L199) - Function
  - `src.modules.returns.store.defineStore('returns') callback.close` (L210-L211) - Class
  - `src.modules.returns.store.useReturnsStore.defineStore('returns') callback.close.updateTarget() callback` (L211-L211) - Function
  - `src.modules.returns.store.defineStore('returns') callback.cancel` (L221-L222) - Class
  - `src.modules.returns.store.useReturnsStore.defineStore('returns') callback.cancel.updateTarget() callback` (L222-L222) - Function
- `src/modules/stats/domain/period.ts`
  - `src.modules.stats.domain.period.StatsPeriodChoice` (L14-L21) - Interface
  - `src.modules.stats.domain.period.periodFromQuery.candidate.interval.find() callback` (L127-L127) - Function
- `src/modules/webhooks/domain/subscription-status.ts`
  - `src.modules.webhooks.domain.subscription-status.SubscriptionStatusFilter` (L32-L35) - Interface
- `src/modules/webhooks/types.ts`
  - `src.modules.webhooks.types.WebhookDeliveryFilters` (L12-L19) - Interface
- `src/ui/composables/use-axios-upload-progress.ts`
  - `src.ui.composables.use-axios-upload-progress.AxiosUploadProgress` (L14-L32) - Interface
- `src/ui/types.ts`
  - `src.ui.types.DetailFieldRow` (L54-L71) - Interface

### Payments Write-Settlement Context
The payments bounded-context that applies the request-semantics contract to money-moving operations. Its store (usePaymentsStore) performs payForOrder, refundPayment, and recordOfflinePayment as guarded writes, using the error predicates to detect conflict/absence and re-read the record instead of showing a stale screen. It pairs with the shared table/record composables (usePagedTable, useRecordOfflinePayment, useMissingRecord) that render the explicit loading/empty/error states the contract produces.

**Related Classes/Methods**:

- `src.modules.payments.store.usePaymentsStore`:53-630
- `src.modules.payments.composables.use-record-offline-payment.useRecordOfflinePayment.recordOfflinePayment`:34-37
- `src.infrastructure.utils.errors.hasErrorCode`:217-231
- `src.modules.payments.composables.use-paged-table.usePagedTable`:39-85

**Source Files:**

- `src/infrastructure/utils/errors.ts`
  - `src.infrastructure.utils.errors.AnsweredRejection` (L67-L77) - Interface
  - `src.infrastructure.utils.errors.hasErrorCode` (L217-L231) - Class
  - `src.infrastructure.utils.errors.hasErrorCode.errors.some() callback` (L223-L228) - Function
- `src/infrastructure/utils/use-missing-record.ts`
  - `src.infrastructure.utils.use-missing-record.useMissingRecord` (L30-L52) - Class
  - `src.infrastructure.utils.use-missing-record.useMissingRecord.<function>` (L35-L51) - Function
- `src/modules/payments/composables/use-paged-table.ts`
  - `src.modules.payments.composables.use-paged-table.PagedTable` (L21-L30) - Interface
  - `src.modules.payments.composables.use-paged-table.usePagedTable` (L39-L85) - Class
  - `src.modules.payments.composables.use-paged-table.usePagedTable.pageTotal.computed() callback` (L56-L56) - Function
  - `src.modules.payments.composables.use-paged-table.usePagedTable.load.catch() callback` (L70-L73) - Function
  - `src.modules.payments.composables.use-paged-table.usePagedTable.watch() callback` (L77-L77) - Function
  - `src.modules.payments.composables.use-paged-table.usePagedTable.onMounted() callback` (L79-L82) - Function
- `src/modules/payments/composables/use-record-offline-payment.ts`
  - `src.modules.payments.composables.use-record-offline-payment.useRecordOfflinePayment` (L20-L39) - Class
  - `src.modules.payments.composables.use-record-offline-payment.useRecordOfflinePayment.recordOfflinePayment` (L34-L37) - Method
  - `src.modules.payments.composables.use-record-offline-payment.useRecordOfflinePayment.recordOfflinePayment.then() callback` (L36-L36) - Function
- `src/modules/payments/store.ts`
  - `src.modules.payments.store.usePaymentsStore` (L53-L630) - Class
  - `src.modules.payments.store.usePaymentsStore.defineStore('payments') callback` (L53-L630) - Function
  - `src.modules.payments.store.usePaymentsStore.defineStore('payments') callback.fetchMethods.fetchAny() callback` (L107-L111) - Function
  - `src.modules.payments.store.usePaymentsStore.defineStore('payments') callback.fetchMethods.fetchAny() callback.then() callback` (L108-L111) - Function
  - `src.modules.payments.store.defineStore('payments') callback.fetchPaymentForOrder` (L122-L129) - Class
  - `src.modules.payments.store.usePaymentsStore.defineStore('payments') callback.fetchPaymentForOrder.fetchAny() callback` (L123-L129) - Function
  - `src.modules.payments.store.usePaymentsStore.defineStore('payments') callback.fetchPaymentForOrder.fetchAny() callback.then() callback` (L125-L128) - Function
  - `src.modules.payments.store.usePaymentsStore.defineStore('payments') callback.rereadAfterFault` (L143-L156) - Class
  - `src.modules.payments.store.usePaymentsStore.defineStore('payments') callback.rereadAfterFault.then() callback` (L154-L156) - Function
  - `src.modules.payments.store.usePaymentsStore.defineStore('payments') callback.readPayment.fetchAny() callback` (L166-L166) - Function
  - `src.modules.payments.store.defineStore('payments') callback.payForOrder` (L187-L213) - Class
  - `src.modules.payments.store.usePaymentsStore.defineStore('payments') callback.payForOrder.fetchAny() callback` (L193-L212) - Function
  - `src.modules.payments.store.defineStore('payments') callback.payForOrder.fetchAny() callback.then() callback` (L196-L201) - Function
  - `src.modules.payments.store.usePaymentsStore.defineStore('payments') callback.payForOrder.fetchAny() callback.then() callback` (L203-L207) - Function
  - `src.modules.payments.store.usePaymentsStore.defineStore('payments') callback.payForOrder.fetchAny() callback.catch() callback` (L208-L211) - Function
  - `src.modules.payments.store.usePaymentsStore.defineStore('payments') callback.finishAtProvider.fetchAny() callback` (L230-L245) - Function
  - `src.modules.payments.store.usePaymentsStore.defineStore('payments') callback.finishAtProvider.fetchAny() callback.then() callback` (L233-L236) - Function
  - `src.modules.payments.store.usePaymentsStore.defineStore('payments') callback.finishAtProvider.fetchAny() callback.catch() callback` (L237-L243) - Function
  - `src.modules.payments.store.usePaymentsStore.defineStore('payments') callback.readPaymentWithRefund` (L256-L264) - Class
  - `src.modules.payments.store.usePaymentsStore.defineStore('payments') callback.readPaymentWithRefund.then() callback` (L261-L264) - Function
  - `src.modules.payments.store.defineStore('payments') callback.refundPayment` (L284-L320) - Class
  - `src.modules.payments.store.usePaymentsStore.defineStore('payments') callback.refundPayment.fetchAny() callback` (L294-L319) - Function
  - `src.modules.payments.store.usePaymentsStore.defineStore('payments') callback.refundPayment.fetchAny() callback.then() callback` (L301-L304) - Function
  - `src.modules.payments.store.usePaymentsStore.defineStore('payments') callback.refundPayment.fetchAny() callback.catch() callback` (L305-L318) - Function
  - `src.modules.payments.store.usePaymentsStore.defineStore('payments') callback.settleRefundByHand.fetchAny() callback` (L343-L363) - Function
  - `src.modules.payments.store.usePaymentsStore.defineStore('payments') callback.settleRefundByHand.fetchAny() callback.then() callback` (L349-L353) - Function
  - `src.modules.payments.store.usePaymentsStore.defineStore('payments') callback.settleRefundByHand.fetchAny() callback.catch() callback` (L354-L360) - Function
  - `src.modules.payments.store.usePaymentsStore.defineStore('payments') callback.cancelRefund.fetchAny() callback` (L383-L400) - Function
  - `src.modules.payments.store.usePaymentsStore.defineStore('payments') callback.cancelRefund.fetchAny() callback.then() callback` (L387-L391) - Function
  - `src.modules.payments.store.usePaymentsStore.defineStore('payments') callback.cancelRefund.fetchAny() callback.catch() callback` (L392-L398) - Function
  - `src.modules.payments.store.usePaymentsStore.defineStore('payments') callback.syncRefunds.fetchAny() callback` (L413-L420) - Function
  - `src.modules.payments.store.usePaymentsStore.defineStore('payments') callback.syncRefunds.fetchAny() callback.then() callback` (L415-L419) - Function
  - `src.modules.payments.store.defineStore('payments') callback.recordOfflinePayment` (L434-L449) - Class
  - `src.modules.payments.store.usePaymentsStore.defineStore('payments') callback.recordOfflinePayment.fetchAny() callback` (L436-L448) - Function
  - `src.modules.payments.store.usePaymentsStore.defineStore('payments') callback.recordOfflinePayment.fetchAny() callback.then() callback` (L439-L443) - Function
  - `src.modules.payments.store.usePaymentsStore.defineStore('payments') callback.recordOfflinePayment.fetchAny() callback.catch() callback` (L444-L447) - Function
  - `src.modules.payments.store.usePaymentsStore.defineStore('payments') callback.findOrderIdByReference.fetchAny() callback` (L464-L467) - Function
  - `src.modules.payments.store.usePaymentsStore.defineStore('payments') callback.findOrderIdByReference.fetchAny() callback.then() callback` (L466-L466) - Function
  - `src.modules.payments.store.usePaymentsStore.defineStore('payments') callback.fetchPaymentsPage.fetchAny() callback` (L515-L524) - Function
  - `src.modules.payments.store.usePaymentsStore.defineStore('payments') callback.fetchPaymentsPage.fetchAny() callback.then() callback` (L517-L523) - Function
  - `src.modules.payments.store.usePaymentsStore.defineStore('payments') callback.fetchAwaitingPage.fetchAny() callback` (L537-L552) - Function
  - `src.modules.payments.store.usePaymentsStore.defineStore('payments') callback.fetchAwaitingPage.fetchAny() callback.then() callback` (L545-L551) - Function
  - `src.modules.payments.store.usePaymentsStore.defineStore('payments') callback.fetchRefundsPage.fetchAny() callback` (L561-L570) - Function
  - `src.modules.payments.store.usePaymentsStore.defineStore('payments') callback.fetchRefundsPage.fetchAny() callback.then() callback` (L563-L569) - Function
  - `src.modules.payments.store.usePaymentsStore.defineStore('payments') callback.fetchAttention.fetchAny() callback` (L579-L585) - Function
  - `src.modules.payments.store.usePaymentsStore.defineStore('payments') callback.fetchAttention.fetchAny() callback.then() callback` (L581-L584) - Function
  - `src.modules.payments.store.usePaymentsStore.defineStore('payments') callback.useResetOnViewerChange() callback` (L591-L601) - Function

### Inventory Stock-Mutation Context
The inventory bounded-context that applies the same once-only write contract to stock operations. Its store (useInventoryStore) performs adjust, receive, setLimit, and sweep as guarded writes, then re-reads levels/movements after a fault (reloadAfterWrite, rereadAfterFault, refetchLevelsThen) so a lost or replayed answer never double-applies a counted change. It is the canonical consumer of the idempotency + re-read-after-fault semantics for non-monetary counted resources.

**Related Classes/Methods**:

- `src.modules.inventory.store.useInventoryStore`:63-312
- `src.modules.inventory.store.useInventoryStore.defineStore('inventory') callback.reloadAfterWrite`:279-282

**Source Files:**

- `src/modules/inventory/store.ts`
  - `src.modules.inventory.store.useInventoryStore` (L63-L312) - Class
  - `src.modules.inventory.store.useInventoryStore.defineStore('inventory') callback` (L63-L312) - Function
  - `src.modules.inventory.store.defineStore('inventory') callback.fetchMovements` (L128-L136) - Class
  - `src.modules.inventory.store.useInventoryStore.defineStore('inventory') callback.fetchMovements.fetchAny() callback` (L129-L136) - Function
  - `src.modules.inventory.store.useInventoryStore.defineStore('inventory') callback.fetchMovements.fetchAny() callback.then() callback` (L131-L135) - Function
  - `src.modules.inventory.store.defineStore('inventory') callback.fetchLevels` (L145-L153) - Class
  - `src.modules.inventory.store.useInventoryStore.defineStore('inventory') callback.fetchLevels.fetchAny() callback` (L146-L153) - Function
  - `src.modules.inventory.store.useInventoryStore.defineStore('inventory') callback.fetchLevels.fetchAny() callback.then() callback` (L148-L152) - Function
  - `src.modules.inventory.store.defineStore('inventory') callback.fetchPreorderLevels` (L162-L173) - Class
  - `src.modules.inventory.store.useInventoryStore.defineStore('inventory') callback.fetchPreorderLevels.fetchAny() callback` (L163-L173) - Function
  - `src.modules.inventory.store.useInventoryStore.defineStore('inventory') callback.fetchPreorderLevels.fetchAny() callback.collect` (L164-L168) - Class
  - `src.modules.inventory.store.useInventoryStore.defineStore('inventory') callback.fetchPreorderLevels.fetchAny() callback.collect.then() callback` (L165-L168) - Function
  - `src.modules.inventory.store.useInventoryStore.defineStore('inventory') callback.fetchPreorderLevels.fetchAny() callback.then() callback` (L169-L172) - Function
  - `src.modules.inventory.store.useInventoryStore.defineStore('inventory') callback.refetchLevelsThen` (L182-L182) - Class
  - `src.modules.inventory.store.useInventoryStore.defineStore('inventory') callback.refetchLevelsThen.then() callback` (L182-L182) - Function
  - `src.modules.inventory.store.defineStore('inventory') callback.setLimit` (L191-L192) - Class
  - `src.modules.inventory.store.useInventoryStore.defineStore('inventory') callback.setLimit.fetchAny() callback` (L192-L192) - Function
  - `src.modules.inventory.store.useInventoryStore.defineStore('inventory') callback.rereadAfterFault` (L205-L214) - Class
  - `src.modules.inventory.store.defineStore('inventory') callback.rereadAfterFault.then() callback` (L208-L208) - Function
  - `src.modules.inventory.store.useInventoryStore.defineStore('inventory') callback.rereadAfterFault.then() callback` (L212-L214) - Function
  - `src.modules.inventory.store.defineStore('inventory') callback.receive` (L224-L237) - Class
  - `src.modules.inventory.store.useInventoryStore.defineStore('inventory') callback.receive.fetchAny() callback` (L226-L235) - Function
  - `src.modules.inventory.store.useInventoryStore.defineStore('inventory') callback.receive.fetchAny() callback.then() callback` (L228-L231) - Function
  - `src.modules.inventory.store.useInventoryStore.defineStore('inventory') callback.receive.fetchAny() callback.catch() callback` (L232-L235) - Function
  - `src.modules.inventory.store.defineStore('inventory') callback.adjust` (L247-L260) - Class
  - `src.modules.inventory.store.useInventoryStore.defineStore('inventory') callback.adjust.fetchAny() callback` (L249-L258) - Function
  - `src.modules.inventory.store.useInventoryStore.defineStore('inventory') callback.adjust.fetchAny() callback.then() callback` (L251-L254) - Function
  - `src.modules.inventory.store.useInventoryStore.defineStore('inventory') callback.adjust.fetchAny() callback.catch() callback` (L255-L258) - Function
  - `src.modules.inventory.store.defineStore('inventory') callback.sweep` (L267-L268) - Class
  - `src.modules.inventory.store.useInventoryStore.defineStore('inventory') callback.sweep.fetchAny() callback` (L268-L268) - Function
  - `src.modules.inventory.store.useInventoryStore.defineStore('inventory') callback.sweep.fetchAny() callback.then() callback` (L268-L268) - Function
  - `src.modules.inventory.store.useInventoryStore.defineStore('inventory') callback.reloadAfterWrite` (L279-L282) - Class
  - `src.modules.inventory.store.defineStore('inventory') callback.reloadAfterWrite.then() callback` (L281-L281) - Function
  - `src.modules.inventory.store.useInventoryStore.defineStore('inventory') callback.reloadAfterWrite.then() callback` (L282-L282) - Function
  - `src.modules.inventory.store.useInventoryStore.defineStore('inventory') callback.useResetOnViewerChange() callback` (L287-L295) - Function
