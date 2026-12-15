---
source: src/modules/delivery/tests/shipment-row.spec.ts
source_sha256: 491d129a31fbcf54350a9b817101434267ad5f9b3d3abc69755286e34d5284e1
context_sha256: 9e7cf60652638a0191d5fff138f2dd567f739055bf4772abb508d2285d539b96
generated_at: 2026-12-14T11:13:10.814951+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/delivery/tests/shipment-row.spec.ts

## Purpose
Vitest spec for `ShipmentRow.vue`, which renders one shipment and its staff controls. It mounts the real component with Vuetify and i18n (English locale), and spies on the delivery store's write actions. It checks what the row displays and that each control appears only when the shipment's own `actions` flags allow it. It also checks that a refused action is shown in place instead of being passed to the page.

## Key elements
- `mountRow(shipment, orderAddress?)` mounts `ShipmentRow` with `shipment` and `orderAddress` props and the `vuetify` and `i18n` plugins. It returns `{ wrapper, store }`, where `store` is `useDeliveryStore()`.
- `beforeEach` sets a fresh active Pinia and awaits `loadLocale('en')`.
- `wireModulesIntoCore()` runs once at module load.
- `describe` blocks and what they cover:
  - **what a row shows**: status in words, tracking code, dates, and line items.
  - **a parcel reported lost**:
    - Shows the "Lost in transit" status, the reason, and the message given to the buyer.
    - Shows the staff `lostNote` only when the server sent it.
    - Names a damaged parcel as "Damaged".
    - Shows `mark-delivered` on a lost parcel only when `actions.deliver` is true.
  - **reporting a loss**: the `open-report-lost` button appears only when `actions.markLost` is true.
  - **where the parcel went**:
    - The destination is shown when the order's address, passed as `orderAddress`, differs from `shipment.destination`.
    - It is hidden when `orderAddress` equals `formatAddressLine(destination)`, or when there is no destination.
  - **a tracked parcel still waiting for its code**:
    - The "Tracking code missing" chip shows only while `awaitingTracking` is true.
    - The first code can be set through the same form, even on a delivered shipment (`editTracking('s1', 'TRK-NEW')`).
  - **the controls come from `actions`**:
    - With no actions, neither the deliver button nor the tracking input renders.
    - Clicking deliver calls `store.deliver('s1')` and emits `moved` once.
    - The tracking save button is disabled until the input differs from the current code and is non-empty. Submitting then calls `editTracking('s1', 'TRK-2')` and emits `moved`.
    - A rejected `deliver` shows the error text in `shipment-row-error` and does not emit `moved`.

## Relationships
- `src/modules/delivery/components/ShipmentRow.vue`: the component under test. The spec relies on its `data-test` hooks and its `moved` event.
- `src/modules/delivery/store.ts`: `useDeliveryStore` supplies the store, whose `deliver` and `editTracking` are replaced with mocked spies.
- `src/modules/delivery/tests/delivery-fixtures.ts`: `aShipment(overrides)` builds `Shipment` records. The fixture's id is `s1`, as the call assertions show.
- `tests/support/unit/wire-modules.ts`: `wireModulesIntoCore()` wires the modules into the core before the tests run.
- `tests/support/unit/mounted-vm.ts`: `nextRenderTick(wrapper)` waits for re-render after async interactions.
- Also imports `formatAddressLine` from infrastructure formatters, `i18n` and `loadLocale` from `@/i18n`, and `vuetify` from `@/ui/vuetify`.

## Notes
- The fixture's default shipment has no `actions` set. The "neither control" and "absent" cases rely on `aShipment()` offering none.
- The async tests return their promise chains rather than using `await`.
- Tests assert on `data-test` attributes, not on component internals.
