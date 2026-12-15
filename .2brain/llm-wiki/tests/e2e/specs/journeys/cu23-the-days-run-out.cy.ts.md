---
source: tests/e2e/specs/journeys/cu23-the-days-run-out.cy.ts
source_sha256: 01b6d20a89c55bfaa8442d35910a02cd083409163b21ed36b17047c8baa0a38f
context_sha256: 5bc9a43129ca9a8a0b06607e30f67db1ad10497a690575456cc5c7a25c810f27
generated_at: 2026-12-14T13:57:00.060986+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/cu23-the-days-run-out.cy.ts

## Purpose
Cypress end-to-end journey "CU23 · The days run out". It checks that the right of withdrawal ends on a whole calendar day. The button is still offered on the last day, even at 1 a.m. Only after that day is it disabled, and the API agrees by refusing with `RETURN_WINDOW_CLOSED`. The spec never hard-codes the period length. It reads the deadline from `Order.withdrawUntil`, so a deployment with a longer window behaves the same. After the deadline, the return form still offers faulty goods, but not withdrawal as a reason.

## Key elements
- `// requires-module: account, orders, returns` — header marker declaring the modules this spec needs.
- `HOUR_MS` — one hour in milliseconds, used for clock offsets.
- `OrderLike` / `RefusalBody` — minimal types for the order's `withdrawUntil` and the API error envelope (`errors[].code`).
- `apiRefusesWithdrawal(orderId)` — logs in as a fresh device of the `user` account via the `deviceLogin` task. It then POSTs `/returns` with `reason: 'withdrawal'` through the `deviceRequest` task. It asserts a 4xx status and that the error codes include `RETURN_WINDOW_CLOSED`.
- `travelTo(target)` — reads the demo backend clock from `/__test/clock`, asserts the target is ahead of it, and moves the clock forward by the difference.
- Test 1 (any profile): an order from `order.deliveredLongAgo` has a disabled `withdraw-button`. It shows `withdraw-blocked-reason` containing "withdrawal period" and has no `withdrawal-until`. The API also refuses the withdrawal.
- Test 2 (demo profile only): uses `order.deliveredRecent`. It reads the deadline from `GET /orders/:id`, then moves the clock through four checkpoints. Each checkpoint is checked after clearing cookies and logging in again.
  - Deadline − 23h: the button is offered.
  - Deadline + 2h: the "silent grace day", the button is still enabled.
  - Deadline + 26h: the button is disabled, the reason is shown and the API refuses.
  - The return form (`return-request-open`, `return-reason`) lists "Defective goods" but not "Withdrawal".

## Relationships
- Imports the `Device` and `DeviceResponse` types from `scripts/e2e/device-session.ts`. They type the results of the `deviceLogin` and `deviceRequest` Cypress tasks, which this spec calls directly.

## Notes
- The spec deliberately calls the tasks directly and does not import `support/e2e/harness`. That module would pull in `scenario.ts`, and the spec would then keep its own copy of the backend description, which goes stale after a live reset.
- `travelTo` only moves the clock forward, so the checkpoints must run in increasing order.
- The session is cleared (`cy.clearAllCookies()`, then `cy.loginAs`) after each clock jump because days have passed for the session too.
- The test titles and step text describe a one-day grace after the announced last day. The deadline itself comes from the server.
