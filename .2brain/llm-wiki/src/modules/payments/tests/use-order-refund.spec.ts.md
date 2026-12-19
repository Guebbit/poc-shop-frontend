---
source: src/modules/payments/tests/use-order-refund.spec.ts
source_sha256: aac9827c04a9f956f2f77508c2efb9c65e864b904fb96fe3dca76e439ce6fcd5
context_sha256: 05bdee89aa86081998143692c842de20b2607be44ba0660c86e8d0dd53eae185
generated_at: 2026-12-19T11:38:32.756806+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/payments/tests/use-order-refund.spec.ts

## Purpose
Vitest spec for the `useOrderRefund` composable, the operator's refund control for an order. It pins that the composable decides nothing itself. `canRefund`, `canRecordLateTransfer` and `settleable` are read back from the server's `actions` on the payment record. Rule changes on the API therefore move the control without a client edit.

## Key elements
- `payment(refund, owed, recordLateTransfer)` is a local factory built on `aPayment`. It sets `actions.refund`, `actions.settleRefundByHand` (the `owed` ids, each also added as a pending 12.00 EUR refund) and `actions.recordLateTransfer`. With `refund` false it also sets `displayStatus: 'refunded'` and `amountRefunded: '50.00'`.
- `responses` is a map of canned replies keyed by `METHOD /url`. Each test can override it, and `beforeEach` resets it to a default set: the order's payments list, `POST /payments/p1/refunds`, and `GET /payments/p1` (refunded state).
- `vi.mock('@/infrastructure/http')` replaces `orvalMutator`. A stubbed key resolves through `parseOrvalFixture`. A missing key rejects with `aProblem(404, ...)`.
- `sentBodies()` returns the request bodies sent to `/payments/p1/refunds`, oldest first.
- `settled()` is a one-microtask wait that lets the immediate watcher's fetch finish.
- The `describe('useOrderRefund')` block covers:
  - A failed payment read produces one toast containing the error message and leaves `canRefund` false.
  - `canRefund` and `canRecordLateTransfer` follow the server's flags.
  - After `refund()`, the refreshed record carries `refund: false`, so `canRefund` becomes false.
  - The `paidOutside` statement is sent with the amount, or with no amount for "what is left". An ordinary refund sends no `paidOutside` key.
  - Typed amounts are normalised to two decimal places (`'12.5'` becomes `'12.50'`, `'7'` becomes `'7.00'`).
  - A failed refund with `failureReason: 'lost_or_stolen_card'` returns a `warning` notice containing "press Mark returned" (after `loadLocale('en')`).
  - `settleable` lists the hand-paid refunds the server names, and `settle('r1')` drops the settled one.
  - An empty payments list enables nothing.
  - `refund()` with an undefined order id resolves to `undefined`.

## Relationships
- Tests `useOrderRefund` from `../composables/use-order-refund`.
- Mocks `orvalMutator` from `src/infrastructure/http`, which is the only network boundary. Tests also spy on it to inspect requests.
- Uses `aPayment` from `payment-fixtures.ts` (in the same `tests` folder) to build payment records.
- Uses `aProblem` from `tests/support/unit/fixtures.ts` to build API error envelopes.
- Uses `parseOrvalFixture` from `tests/support/unit/orval-fixture-schema.ts` to turn stub payloads into responses.
- Calls `wireModulesIntoCore()` from `tests/support/unit/wire-modules.ts` at load time.
- Also uses `useNotificationsStore` from `@guebbit/vue-toolkit` (toasts), `loadLocale` from `@/i18n`, and Pinia (a fresh `createPinia()` per test).

## Notes
- The tests return promise chains instead of using `async`/`await`.
- Missing stubs reject with a 404 in the API error-envelope shape. The mock marks this as the client's rejection contract and silences the `prefer-promise-reject-errors` lint rule for it.
- The `orvalMutator` mock reads `responses` at call time, so tests can reassign or mutate it after `beforeEach`.
