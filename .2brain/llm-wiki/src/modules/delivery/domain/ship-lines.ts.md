---
source: src/modules/delivery/domain/ship-lines.ts
source_sha256: 2eba049c4c24d141ffbe4cb01e0e044a6b8c13440e3304a5b4a42a9632a04955
context_sha256: 7521797144b628ea75c9622c9511bab66f1c3be1acba5516b6dfc278b680c022
generated_at: 2026-12-14T11:10:21.053142+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/delivery/domain/ship-lines.ts

## Purpose

Pure helpers behind the delivery panels. They decide what a ship dialog may send and how many shipments an order arrives in. The server still re-checks every limit (`DELIVERY_LINES_INVALID`). These helpers only keep the form from asking for the impossible and spare the page from counting by hand.

## Key elements

- `ShipLineInput` — one shipment line as the API takes it: `productId` and `quantity` (at least 1).
- `ShipLinesVerdict` — result of reading the dialog: `valid` flag plus `lines: ShipLineInput[]` to send.
- `shippableLines(lines)` — returns the fulfillment-order lines with `remaining > 0`, in order.
- `readShipLines(lines, typed)` — validates the dialog's string quantity fields (keyed by product id) against each shippable line's `remaining`.
  - A missing key counts as empty, which becomes 0.
  - A field fits if it is a whole number from 0 up to `remaining`.
  - `valid` is true only if every field fits and at least one quantity is above 0.
  - `lines` holds only the non-zero entries, in line order.
- `shipmentCount(fulfillmentOrders, shipments)` — the number behind "Arrives in N shipments". It returns the larger of two counts:
  - shipments belonging to physical fulfillment orders;
  - physical fulfillment orders whose status is not `canceled`.

## Relationships

- Imports the `FulfillmentOrder`, `FulfillmentOrderLine` and `Shipment` types from `@types`.
- `ShipItemsDialog.vue` and `ShipmentPanel.vue` are its neighbors in the delivery components. From the module docs, the ship dialog is the consumer of the line-reading helpers and the panels are the consumer of the count.
- `src/modules/delivery/domain/index.ts` and `src/modules/delivery/tests/ship-lines.spec.ts` are also listed as graph neighbors.

## Notes

- `shipmentCount` takes the max, so the number does not shrink when the first parcel ships and the fulfillment order stops counting as pending.
- Digital fulfillment orders are excluded. Canceled ones are excluded from the pending count, but a shipment already cut for a canceled physical fulfillment order still counts.
- `readShipLines` uses `Number(...)`, so an empty string becomes 0 and non-numeric input becomes `NaN`. `NaN` fails the integer check, so it makes the verdict invalid.
- Lines with no units remaining are ignored by `readShipLines`, even if a typed value exists for them.
