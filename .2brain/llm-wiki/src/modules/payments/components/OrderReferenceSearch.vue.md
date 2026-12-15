---
source: src/modules/payments/components/OrderReferenceSearch.vue
source_sha256: 164b8edbe6cca5a3c443b1080f16cd6582b09f42add2e94ab0c5623288bf9c88
context_sha256: 6f3ddc8080d2475470b3127051f8ba73f6665ed136c9a716c77401f4de678f15
generated_at: 2026-12-14T12:06:58.515743+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/payments/components/OrderReferenceSearch.vue

## Purpose
A single-field lookup that lets an admin paste an RF creditor reference (e.g. from a bank statement line) and find the order it pays. It doesn't navigate itself. It emits the found order's id, and the host decides what to do (the orders list host jumps to `OrderEdit`). It is published only to operators with `create:Payment`.

## Key elements
- **Named script block**: a plain `<script>` exporting `name: 'OrderReferenceSearch'`, because `<script setup>` can't declare a component name. This gives devtools and `<KeepAlive>` a stable name.
- **`found` emit**: `found: [orderId: string]`, fired only when a search lands on an order.
- **`reference`**: a ref holding the typed text. It is cleared after a successful find.
- **`search()`**: trims the input. It does nothing if the input is blank or the store is `loading`. Otherwise it clears any prior error and calls `paymentsStore.findOrderIdByReference`. A falsy result shows a "not found" warning (`order-reference-search.error-not-found`). A found id clears the field and emits `found`. A rejection goes to `reportSearchError`.
- **`useBlockingError()`**: supplies `message`, `type`, `report`, `warn` and `clear` for the component's blocked state.
- **Template**: a `v-card` with a `v-text-field` (Enter triggers search, and typing clears the error), a `v-btn` (disabled while the field is blank or the store is loading), and an `InlineErrorAlert`. All three carry `data-test` attributes: `order-reference-search`, `-input`, `-submit` and `-error`.

## Relationships
- `src/modules/payments/store.ts`: uses `usePaymentsStore()` for `findOrderIdByReference` and the `loading` flag.
- `src/infrastructure/utils/logger.ts`: no direct import here. Error reporting goes through `useBlockingError`, which sits in the neighboring utils.
- `src/modules/payments/index.ts`: the module entry point, which presumably publishes this component for other hosts to mount.
- `src/modules/payments/views/PaymentsList.vue`: a neighbor in the dependency graph. This file doesn't import it.
- `src/modules/payments/tests/order-reference-search.spec.ts`: the spec for this component.
- Imports `InlineErrorAlert` (`@/ui/molecules`) and `useBlockingError` (`@/infrastructure/utils`).

## Notes
- The `payments` module declares no `dependsOn` on `orders`, because hosts may not have `orders`. This is why the component emits an id and names no route.
- A miss and a real failure both block the search, so both render inline through `InlineErrorAlert` and not as a toast. They differ only in tone and in whether Faro is told: `warn` is used for a miss and `report` for a failure.
- It deliberately doesn't use `ListSearchActions`. This is a one-shot lookup with no form and no persistent filtered list.
