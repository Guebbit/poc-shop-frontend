---
source: src/modules/payments/components/OrderDisputes.vue
source_sha256: 41bad8f01f5ac1e756186d2e09ae8d9f1ca923b84ad834482fa0b23c51b1e473
context_sha256: db28dc4d87cbdd29c3dfb24f5b76d8741e52bb60129f511d6a27b04f90de70d5
generated_at: 2026-12-14T12:06:44.776247+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/payments/components/OrderDisputes.vue

## Purpose
Order-page wrapper that shows the disputes for an order's payment. It reads the payment already held in the payments store (fetched elsewhere by the page's `useOrderRefund`) and passes the matching disputes to `DisputeBanner`. It fetches nothing itself. It is exposed as a component so the store stays on the payments module's side of the barrel.

## Key elements
- **Default export `{ name: 'OrderDisputes' }`** (plain `<script>` block): gives the component a stable name for devtools and `<KeepAlive>`. `<script setup>` can't declare a name.
- **Prop `orderId: string`**: the order this banner belongs to.
- **`payment`**: obtained with `storeToRefs(usePaymentsStore())`. It is the payment the store last read, whichever order that was for.
- **`disputes`** (computed): `payment.disputes ?? []` when `payment.orderId === orderId`. Otherwise `[]`.
- **Template**: renders only `<DisputeBanner :disputes="disputes" />`.

## Relationships
- **`src/modules/payments/store.ts`**: `usePaymentsStore` supplies the reactive `payment`. The component only reads it.
- **`src/modules/payments/components/DisputeBanner.vue`**: the presentational child. It receives the filtered `disputes` array as a prop.
- **`src/modules/payments/index.ts`** (the module barrel): the file's doc comment says the component crosses the barrel so the store doesn't have to. This page doesn't show how it is exported.
- **`src/modules/payments/tests/dispute-banner.spec.ts`**: a related test file. The page doesn't show what it covers.

## Notes
- The `orderId` check guards against a stale response. If a payment read for another order lands after the route has moved on, the banner shows no disputes instead of the wrong ones.
- The component depends on the page having already loaded the payment. If nothing has loaded it, the banner gets an empty list.
