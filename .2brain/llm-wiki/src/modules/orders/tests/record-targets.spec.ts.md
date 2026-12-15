---
source: src/modules/orders/tests/record-targets.spec.ts
source_sha256: 2fcd19c504abdb7aae23e7db854f63484b0d1bdedc2aa45a4d1dbb5e207075a7
context_sha256: 4266bfa4ff2ebbb2efc0d89757c425e998fb00586efd76d2324ef5f5fb496fa0
generated_at: 2026-12-14T12:01:40.384485+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/orders/tests/record-targets.spec.ts

## Purpose
Vitest spec that checks which staff pages the `orders` module declares for the records it owns. It reads them the way the audit log and the notification bell do: through the kernel registry, with only the orders module installed.

## Key elements
- **Audit targets suite**: registers the module's audit targets, then asserts that `auditTargetRouteOf('order')` returns `'OrderTarget'`.
- **Event targets suite**: registers the module's event targets, then asserts that `eventTargetRouteOf(eventName)` returns `'OrderTarget'` for each of these events:
  - `order.paid`
  - `payment.settled`
  - `return.approved`
  - `shipment.lost`
  - `fulfillment_order.held`
  - `inventory.reserved`
- Both suites use `it.each` and call the `register*` function inside each case.

## Relationships
- Imports the default export of `src/modules/orders/module.ts` and passes it, as the only module, to `collectModuleAuditTargets` and `collectModuleEventTargets`. The tests check the audit and event targets that module declares.

## Notes
- Every event, including non-order ones such as `payment.settled`, `return.approved` and `shipment.lost`, is expected to open the same `OrderTarget` page. The tests treat the order as the record those events are about.
- Registration runs again in each test case, so the tests rely on repeated registration being safe.
- The audit suite has a single case, written as a one-row table. That makes it easy to add more record types.
