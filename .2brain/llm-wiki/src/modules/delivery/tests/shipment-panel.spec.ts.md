---
source: src/modules/delivery/tests/shipment-panel.spec.ts
source_sha256: fd0f2a564cca2549857b2e225ec285b2258acc01b370bd3e3544ac52a4a6ddb7
context_sha256: 4c5e4705b914a0ec659d32999c7478b602596ec2c9f6c8687129b4c768f09ab6
generated_at: 2026-12-14T11:12:55.130828+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/delivery/tests/shipment-panel.spec.ts

## Purpose
Vitest spec for `ShipmentPanel.vue`, the shipping section of the order page. It mounts the real panel and the real cards under it, with only the delivery store's fetches stubbed. It covers the panel's own logic: which cards render for the order, the "arrives in N shipments" line, the order-level "start fulfillment" action, and the re-fetch when `orderId` changes. The cards' buttons, the store calls and the backend's eligibility rules are tested elsewhere (`fulfillment-order-card.spec.ts`, `store.spec.ts`, the backend).

## Key elements
- `mountPanel(props)` is a helper that takes `orderId` and an optional `canStart`. It spies on `store.fetchFulfillmentForOrder` (mocked to resolve) before mounting, then mounts `ShipmentPanel` with the `vuetify` and `i18n` plugins. It returns `{ wrapper, store }`.
- `beforeEach` sets a fresh Pinia and loads the `en` locale.
- `describe('what the panel lists')` has three cases:
  - An empty state shows `shipment-panel-empty` ("Nothing to ship") and no cards.
  - One `fulfillment-order-card` renders per fulfillment order, and each card shows only its own shipments (`shipment-row`).
  - Records whose `orderId` belongs to another order are not shown.
- `describe('"arrives in N shipments"')` checks that `shipment-count` appears only with two or more fulfillment orders. It then reads "Arrives in 2 shipments".
- `describe('the start-fulfillment door')` has three cases:
  - The `mark-started` button shows only when `canStart` is true.
  - Clicking it calls `store.process('o1')`, re-fetches the fulfillment (two fetch calls in total) and emits `moved` once.
  - If `process` rejects, the message appears in `shipment-panel-error` and `moved` is not emitted.
- `describe('following the order')` checks that `setProps({ orderId })` triggers a new `fetchFulfillmentForOrder` call without a remount.

## Relationships
- `src/modules/delivery/components/ShipmentPanel.vue` is the component under test.
- `src/modules/delivery/store.ts` supplies `useDeliveryStore`. The spec stubs `fetchFulfillmentForOrder` and `process`, and sets `fulfillmentOrders` and `shipments` directly.
- `src/modules/delivery/tests/delivery-fixtures.ts` supplies the `aFulfillmentOrder` and `aShipment` builders.
- `tests/support/unit/wire-modules.ts` provides `wireModulesIntoCore()`, which is called once at module load.
- `tests/support/unit/mounted-vm.ts` provides `nextRenderTick(wrapper)`, which the spec awaits after store changes.
- The spec also uses `@/i18n` (`i18n`, `loadLocale`) and `@/ui/vuetify`.

## Notes
- Spy on the store's fetch before mounting, because the panel calls it at setup with the reference the store holds at that moment.
- The store's lists are shared across every order the instance is given, so the panel must filter by `orderId`. This stops a slow response for the previous order from rendering as the current one's.
- Assertions rely on `data-test` selectors.
- The `canStart` prop stands in for the `actions.process` flag.
