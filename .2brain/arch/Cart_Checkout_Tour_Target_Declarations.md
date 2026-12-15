---
tags:
  - 2brain
  - 2brain/arch
  - project/target-repo
type: architecture
component: Cart_Checkout_Tour_Target_Declarations
---

```mermaid
graph LR
    Cart_State_Core_Guest_Cart_Persistence["Cart State Core & Guest-Cart Persistence"]
    Checkout_Transport_Line_Quantity_Interaction["Checkout Transport & Line-Quantity Interaction"]
    Stock_Polling_Checkout_Refusal_Handling["Stock Polling & Checkout Refusal Handling"]
    Checkout_Transport_Line_Quantity_Interaction -- "calls" --> Cart_State_Core_Guest_Cart_Persistence
    Stock_Polling_Checkout_Refusal_Handling -- "calls" --> Cart_State_Core_Guest_Cart_Persistence
```

## Details

The cart/checkout domain module acting as the producer side of the registry pattern. It declares the tour steps, audit targets, and event targets that the kernel registry will later collect. The module's composables (stock polling, guest-cart, checkout refusals, line-quantity) and store constitute the functional surface that tours point at — each declared tour step references a DOM anchor or store action within this module. This group also carries the checkout-attempt storage and idempotent call machinery that the tour's checkout step exercises.

### Cart State Core & Guest-Cart Persistence
The heart of the module and the primary tour anchor. Owns the single source of truth for the cart (signed-in and guest), the request-ticket ordering that keeps background reads from clobbering writes, and the guest-cart composable that persists the signed-out visitor's lines in localStorage with cross-tab sync. It also carries the checkout-attempt storage that remembers the in-flight Idempotency-Key across a reload. This is the functional surface the tour's 'add to cart' and 'view cart' steps point at.

**Related Classes/Methods**:

- `src.modules.cart.store.useCartStore`:74-824
- `src.modules.cart.composables.use-guest-cart.useGuestCart`:25-133

**Source Files:**

- `src/modules/cart/checkout-attempt-storage.ts`
  - `src.modules.cart.checkout-attempt-storage.CheckoutAttempt` (L23-L36) - Interface
- `src/modules/cart/composables/use-guest-cart.ts`
  - `src.modules.cart.composables.use-guest-cart.useGuestCart` (L25-L133) - Class
  - `src.modules.cart.composables.use-guest-cart.guestQuantity` (L34-L34) - Class
  - `src.modules.cart.composables.use-guest-cart.useGuestCart.guestQuantity.computed() callback` (L34-L34) - Function
  - `src.modules.cart.composables.use-guest-cart.hasGuestLines` (L39-L39) - Class
  - `src.modules.cart.composables.use-guest-cart.useGuestCart.hasGuestLines.computed() callback` (L39-L39) - Function
  - `src.modules.cart.composables.use-guest-cart.useGuestCart.watch() callback` (L46-L48) - Function
  - `src.modules.cart.composables.use-guest-cart.useGuestCart.onScopeDispose() callback` (L63-L63) - Function
- `src/modules/cart/store.ts`
  - `src.modules.cart.store.useCartStore` (L74-L824) - Class
  - `src.modules.cart.store.useCartStore.defineStore('cart') callback` (L74-L824) - Function
  - `src.modules.cart.store.useCartStore.defineStore('cart') callback.cartItems.computed() callback` (L147-L147) - Function
  - `src.modules.cart.store.useCartStore.defineStore('cart') callback.cartSummary.computed() callback` (L152-L152) - Function
  - `src.modules.cart.store.useCartStore.defineStore('cart') callback.cartShipping.computed() callback` (L158-L158) - Function
  - `src.modules.cart.store.useCartStore.defineStore('cart') callback.badgeQuantity.computed() callback` (L286-L288) - Function
  - `src.modules.cart.store.useCartStore.defineStore('cart') callback.badgeMoney.computed() callback` (L296-L299) - Function
  - `src.modules.cart.store.useCartStore.defineStore('cart') callback.useResetOnViewerChange() callback` (L316-L330) - Function
  - `src.modules.cart.store.useCartStore.defineStore('cart') callback.fetchSummary.then() callback` (L341-L344) - Function
  - `src.modules.cart.store.useCartStore.defineStore('cart') callback.fetchSummary.catch() callback` (L345-L353) - Function
  - `src.modules.cart.store.useCartStore.defineStore('cart') callback.fetchCart.then() callback` (L398-L398) - Function
  - `src.modules.cart.store.useCartStore.defineStore('cart') callback.fetchCart.then() callback.replaceCart() callback` (L398-L398) - Function
  - `src.modules.cart.store.useCartStore.defineStore('cart') callback.pollCart.then() callback` (L424-L428) - Function
  - `src.modules.cart.store.useCartStore.defineStore('cart') callback.pollCart.finally() callback` (L429-L431) - Function
  - `src.modules.cart.store.useCartStore.defineStore('cart') callback.updateCartItem.replaceCart() callback` (L473-L473) - Function
  - `src.modules.cart.store.useCartStore.defineStore('cart') callback.updateCartItem.then() callback` (L473-L476) - Function
  - `src.modules.cart.store.useCartStore.defineStore('cart') callback.setShippingMethod.replaceCart() callback` (L488-L488) - Function
  - `src.modules.cart.store.useCartStore.defineStore('cart') callback.checkout.fetchTracked() callback` (L588-L619) - Function
  - `src.modules.cart.store.useCartStore.defineStore('cart') callback.checkout.fetchTracked() callback.then() callback` (L601-L617) - Function
  - `src.modules.cart.store.useCartStore.defineStore('cart') callback.reorder.replaceCartFrom() callback.sendKeyed() callback` (L631-L632) - Function
  - `src.modules.cart.store.useCartStore.defineStore('cart') callback.reorder.replaceCartFrom() callback` (L634-L634) - Function
  - `src.modules.cart.store.useCartStore.defineStore('cart') callback.mergeGuestCart.then() callback` (L728-L743) - Function
  - `src.modules.cart.store.useCartStore.defineStore('cart') callback.mergeGuestCart.then() callback.second.then() callback` (L735-L742) - Function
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

### Checkout Transport & Line-Quantity Interaction
The checkout-attempt machinery and the per-line interaction surface. Contains the stateless transport rules (the Idempotency-Key header, the in-flight retry ladder, and which merge refusals are final), the guest-cart domain operations that feed the merge, and the line-quantity / line-warning / focus-refresh composables that let the customer adjust quantities and see the cart refresh. This is the surface the tour's 'adjust quantity' and 'place order / checkout' steps exercise.

**Related Classes/Methods**:

- `src.modules.cart.idempotent-calls.sendCheckout`:62-75
- `src.modules.cart.composables.use-cart-focus-refresh.useCartFocusRefresh`:17-45
- `src.modules.cart.domain.guest-cart.removeGuestLines`:120-123

**Source Files:**

- `src/modules/cart/composables/use-cart-focus-refresh.ts`
  - `src.modules.cart.composables.use-cart-focus-refresh.useCartFocusRefresh` (L17-L45) - Class
  - `src.modules.cart.composables.use-cart-focus-refresh.useCartFocusRefresh.refresh` (L23-L27) - Class
  - `src.modules.cart.composables.use-cart-focus-refresh.useCartFocusRefresh.refresh.catch() callback` (L24-L26) - Function
  - `src.modules.cart.composables.use-cart-focus-refresh.useCartFocusRefresh.onScopeDispose() callback` (L41-L44) - Function
- `src/modules/cart/composables/use-line-quantity.ts`
  - `src.modules.cart.composables.use-line-quantity.useLineQuantity.senderFor.send` (L89-L117) - Class
  - `src.modules.cart.composables.use-line-quantity.useLineQuantity.senderFor.send.debounce() callback` (L89-L117) - Function
  - `src.modules.cart.composables.use-line-quantity.settle` (L208-L214) - Class
  - `src.modules.cart.composables.use-line-quantity.useLineQuantity.settle.then() callback` (L210-L213) - Function
  - `src.modules.cart.composables.use-line-quantity.useLineQuantity.settle.then() callback.results.some() callback` (L211-L211) - Function
- `src/modules/cart/composables/use-line-warning-text.ts`
  - `src.modules.cart.composables.use-line-warning-text.useLineWarningText` (L17-L32) - Class
  - `src.modules.cart.composables.use-line-warning-text.useLineWarningText.<function>` (L22-L31) - Function
- `src/modules/cart/domain/guest-cart.ts`
  - `src.modules.cart.domain.guest-cart.addGuestLine.existing` (L83-L83) - Class
  - `src.modules.cart.domain.guest-cart.addGuestLine.existing.lines.find() callback` (L83-L83) - Function
  - `src.modules.cart.domain.guest-cart.removeGuestLines` (L120-L123) - Class
  - `src.modules.cart.domain.guest-cart.removeGuestLines.lines.filter() callback` (L123-L123) - Function
  - `src.modules.cart.domain.guest-cart.subtractGuestLines` (L134-L142) - Class
  - `src.modules.cart.domain.guest-cart.subtractGuestLines.lines.flatMap() callback` (L138-L142) - Function
- `src/modules/cart/idempotent-calls.ts`
  - `src.modules.cart.idempotent-calls.sendCheckout` (L62-L75) - Class
  - `src.modules.cart.idempotent-calls.sendCheckout.catch() callback` (L69-L74) - Function
  - `src.modules.cart.idempotent-calls.sendCheckout.catch() callback.then() callback` (L73-L73) - Function
- `src/modules/cart/store.ts`
  - `src.modules.cart.store.useCartStore.defineStore('cart') callback.addGuestItem.held` (L236-L236) - Class
  - `src.modules.cart.store.useCartStore.defineStore('cart') callback.addGuestItem.held.guestLines.value.find() callback` (L236-L236) - Function
  - `src.modules.cart.store.defineStore('cart') callback.fetchCart` (L397-L398) - Class
  - `src.modules.cart.store.useCartStore.defineStore('cart') callback.settleFailedCheckout` (L528-L551) - Class
  - `src.modules.cart.store.useCartStore.defineStore('cart') callback.settleFailedCheckout.then() callback` (L547-L547) - Function
  - `src.modules.cart.store.useCartStore.defineStore('cart') callback.rejectFailedCheckout` (L562-L566) - Class
  - `src.modules.cart.store.useCartStore.defineStore('cart') callback.rejectFailedCheckout.then() callback` (L563-L566) - Function
  - `src.modules.cart.store.defineStore('cart') callback.seedAfterSignIn` (L757-L789) - Class
  - `src.modules.cart.store.useCartStore.defineStore('cart') callback.seedAfterSignIn.settled` (L774-L777) - Class
  - `src.modules.cart.store.defineStore('cart') callback.seedAfterSignIn.settled.read.then() callback` (L775-L775) - Function
  - `src.modules.cart.store.useCartStore.defineStore('cart') callback.seedAfterSignIn.settled.read.then() callback` (L776-L776) - Function
  - `src.modules.cart.store.useCartStore.defineStore('cart') callback.seedAfterSignIn.settled.then() callback` (L781-L784) - Function

### Stock Polling & Checkout Refusal Handling
The reactive/defensive layer around the cart. Owns the interval-based stock poll (gated on tab visibility and owner sign-in), the checkout-refusal composable that maps each classified verdict to its on-screen reaction (inline shortfall lines, unavailable lines, total-changed message, navigation), and the domain error-classification and merge-report logic that shapes those refusals. This is the surface the tour's 'checkout refused / stock changed' steps point at.

**Related Classes/Methods**:

- `src.modules.cart.composables.use-cart-stock-poll.useCartStockPoll`:37-136

**Source Files:**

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
- `src/modules/cart/composables/use-line-quantity.ts`
  - `src.modules.cart.composables.use-line-quantity.useLineQuantity.senderFor.send.debounce() callback.request` (L92-L115) - Class
  - `src.modules.cart.composables.use-line-quantity.useLineQuantity.senderFor.send.debounce() callback.request.then() callback` (L97-L97) - Function
  - `src.modules.cart.composables.use-line-quantity.useLineQuantity.senderFor.send.debounce() callback.request.catch() callback` (L98-L101) - Function
  - `src.modules.cart.composables.use-line-quantity.useLineQuantity.senderFor.send.debounce() callback.request.finally() callback` (L102-L115) - Function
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
  - `src.modules.cart.domain.guest-cart.addGuestLine.lines.map() callback` (L87-L87) - Function
  - `src.modules.cart.domain.guest-cart.setGuestLineQuantity` (L101-L111) - Class
  - `src.modules.cart.domain.guest-cart.setGuestLineQuantity.lines.map() callback` (L108-L109) - Function
  - `src.modules.cart.domain.guest-cart.guestCartQuantity` (L149-L150) - Class
  - `src.modules.cart.domain.guest-cart.guestCartQuantity.lines.reduce() callback` (L150-L150) - Function
  - `src.modules.cart.domain.guest-cart.MergeAttempt` (L199-L208) - Interface
- `src/modules/cart/domain/merge-report.ts`
  - `src.modules.cart.domain.merge-report.MergeReportLine` (L14-L35) - Interface
  - `src.modules.cart.domain.merge-report.changedMergeLines` (L52-L70) - Class
  - `src.modules.cart.domain.merge-report.changedMergeLines.lines.flatMap() callback` (L61-L69) - Function
- `src/modules/cart/store.ts`
  - `src.modules.cart.store.useCartStore.defineStore('cart') callback.noteWarnings.kept` (L215-L217) - Class
  - `src.modules.cart.store.useCartStore.defineStore('cart') callback.noteWarnings.kept.filter() callback` (L216-L216) - Function
