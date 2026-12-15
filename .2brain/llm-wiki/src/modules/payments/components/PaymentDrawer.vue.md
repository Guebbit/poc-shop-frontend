---
source: src/modules/payments/components/PaymentDrawer.vue
source_sha256: d024748e0b74b3c70a8e3a946110a1968d540117625be59fb62e39ce3410b4d0
context_sha256: f34e0a17a953a4f8ce464d1659176464af5546f6e2cd57278680f78307aa92b6
generated_at: 2026-12-14T12:07:32.918162+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/payments/components/PaymentDrawer.vue

## Purpose
A side drawer for a single payment. It shows what the list row has no room for: the payment's refunds, provider references, and the card's last digits. It also offers the actions the server allows: refund, mark a hand-paid refund as returned, cancel a refund with a note, and re-sync refunds from the provider. The component renders whatever the server returns (including provider ids and refund failure reasons) and never checks who is viewing.

## Key elements
- **Dual `<script>` blocks**: a plain block sets `name: 'PaymentDrawer'` for devtools and `<KeepAlive>`, and `<script setup>` holds the logic.
- **`payment` prop** (optional `Payment`) and **`v-model`** (`open`, default `false`).
- **`changed` emit**: fired after a refund call settles. It carries the re-read `Payment`, which is absent if the read was superseded, so the list reloads and an open drawer shows the new state.
- **`DRAWER_WIDTH` / `drawerWidth`**: 440 px, capped at the screen width from Vuetify's `useDisplay`, because Vuetify doesn't cap drawer width.
- **Permission computeds and helpers**: `canRefund` (`actions.refund`), `canSyncRefunds` (`actions.syncRefunds`), and `canSettle(id)` and `canCancel(id)`, which check whether the id is in `actions.settleRefundByHand` or `actions.cancelRefund`.
- **`hintOf(refund)`**: uses `disputeHintFor` to suggest `lost` (Mark returned) or `won` (Cancel refund) for a refund refused as disputed. A hint appears only if the server offers the button it points to.
- **`cancelling`**: the id of the refund whose cancel form is open. Only one can be open at a time.
- **`orderEditLink`**: a link to the `OrderEdit` route, built with `linkIfRouted` and `routerLinkI18n`. It is `undefined` when the build has no `orders` module.
- **Handlers**, all wrapped in `singleFlight` so repeated presses are ignored while one is in flight:
  - `handleRefund`: confirms through `useDialogStore`, calls `store.refundPayment`, and shows a toast built by `refundNotice`. It emits `changed` and closes the drawer unless the refund came back `failed`.
  - `handleMarkReturned`: confirms (the message differs if the refund has a `failureReason`), calls `store.settleRefundByHand`, then toasts, emits and closes.
  - `handleCancelRefund`: has no confirm dialog, because writing the note is the deliberate step. It calls `store.cancelRefund` with the note, then toasts, clears `cancelling`, emits and closes.
  - `handleSyncRefunds`: has no confirm dialog. It calls `store.syncRefunds`, toasts and emits, and the drawer stays open.
- **`refunding`**: a ref that is true while a request is out.
- **`useBlockingError`** (`refundError`, `reportRefundError`, `clearRefundError`): failures render in the drawer instead of as a fading toast. Each handler clears the error before it starts.
- **`useReturnFocus`**: returns focus to the opening row when the drawer closes.

## Relationships
- **`src/modules/payments/store.ts`** (`usePaymentsStore`): supplies `refundPayment`, `settleRefundByHand`, `cancelRefund` and `syncRefunds`.
- **`src/modules/payments/refund-notice.ts`** (`refundNotice`): builds the toast text and type after a refund.
- **`src/modules/payments/dispute-hint.ts`** (`disputeHintFor`): feeds `hintOf`.
- **`PaymentStatusChip.vue`, `RefundCancelForm.vue`, `DisputeBanner.vue`**: imported and used as child components. `RefundCancelForm` is the note form behind `cancelling`, and its note feeds `handleCancelRefund`.
- **`payment-drawer.spec.ts`**: the component's test.
- **`PaymentsList.vue`**: presumably the host that handles `changed` and reloads. This is inferred, not visible in the content shown.
- **`AttentionList.vue` and `index.ts`**: no interaction is visible in the shown portion.

## Notes
- The server decides which actions are offered through `payment.actions`. The component only renders them.
- Provider ids and refund failure reasons are shown whenever they are present, with no permission check in the client.
- A refused (`failed`) refund keeps the drawer open so its "Mark returned" button stays within reach.
