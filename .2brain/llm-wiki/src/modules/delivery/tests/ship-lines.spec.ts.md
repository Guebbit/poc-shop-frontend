---
source: src/modules/delivery/tests/ship-lines.spec.ts
source_sha256: e6780771123ba2ffc4aefe93f7c14a1cee467ee3d6c3e4e8d4dd255d10650fd3
context_sha256: fe683046dce0b8a291a127f13d6bb2559dbc9d731734ef807e6c694b584f536b
generated_at: 2026-12-14T11:12:40.908804+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/delivery/tests/ship-lines.spec.ts

## Purpose
Vitest unit tests for the pure helpers behind the ship dialog and the "arrives in N shipments" line. Each case covers a way the entered quantities or the record counts can disagree with what the server would accept.

## Key elements
- `LINES`: shared fixture of two order lines. `p1` (Shirt) has 2 remaining. `p2` (Hat) is fully shipped, with 0 remaining.
- `describe('shippableLines')`: checks that only lines with units left are kept (`['p1']`).
- `describe('readShipLines')`:
  - A positive quantity is sent and a zero is dropped. The result is `{ valid: true, lines: [...] }`.
  - `it.each` cases are refused as `valid: false`: more than remains, a fraction, a negative, zero, and an empty field.
  - A line with nothing remaining (`p2`) is never included, even if a quantity is typed for it.
- `describe('shipmentCount')`:
  - Counts physical fulfillment orders still to ship from.
  - Leaves out digital and canceled fulfillment orders.
  - Counts one per shipment, so a closed fulfillment order with two shipments gives 2.
  - A digital fulfillment order gives 0, even with a delivered shipment.

## Relationships
- Imports `shippableLines`, `readShipLines` and `shipmentCount` from `../domain` (`src/modules/delivery/domain/index.ts`). The implementations are in `src/modules/delivery/domain/ship-lines.ts`, which this spec exercises.
- Uses `aFulfillmentOrder` and `aShipment` from `src/modules/delivery/tests/delivery-fixtures.ts` to build fulfillment orders and shipments with overridden fields (`id`, `number`, `kind`, `status`, `fulfillmentOrderId`).

## Notes
- `readShipLines` takes the typed input as a map of `productId` to string, for example `{ p1: '1' }`.
- Two other cases show how `shipmentCount` treats shipments:
  - A fulfillment order that is already `closed` still counts, so the number does not shrink once the first parcel leaves.
  - Several shipments of one fulfillment order each count.
