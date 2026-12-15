---
source: src/modules/payments/tests/use-order-refund.spec.ts
source_sha256: df8b5ef016c587b487803a374167e4248e12b7b5bd7991ab44024c1471523e71
context_sha256: 05bdee89aa86081998143692c842de20b2607be44ba0660c86e8d0dd53eae185
generated_at: 2026-12-14T12:18:07.513306+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/payments/tests/use-order-refund.spec.ts

## Purpose
Vitest spec for the `useOrderRefund` composable, the operator's refund control. It pins one idea: the composable decides nothing itself. `canRefund` and the other flags are read from the server's `actions.*` on the payment record, so API rule changes move the UI without client edits.

## Key elements
- **`payment(refund, owed, recordLateTransfer)`**: builds a payment fixture through `aPayment`. `refund` sets `actions.refund` and flips `displayStatus` and `amountRefunded` to match. `owed` becomes both the pending `refunds` entries and `actions.settleRefundByHand`. `recordLateTransfer` sets `actions.recordLateTransfer`.
- **`responses`**: a map of canned replies keyed by `METHOD /url`. `beforeEach` resets it with the order's payments list, a succeeded refund POST, and `GET /payments/p1` returning a payment with the refund closed.
- **`vi.mock('@/infrastructure/http')`**: replaces `orvalMutator`. A missing stub rejects with `aProblem(404, ...)`. A hit resolves through `parseOrvalFixture`.
- **`sentBodies()`**: returns the request bodies sent to `/payments/p1/refunds`, oldest first.
- **`settled()`**: a microtask tick that lets the immediate watcher's fetch finish.
- **Test cases**:
  - A failed payment read shows a toast and keeps `canRefund` false.
  - `canRefund` and `canRecordLateTransfer` follow the server's actions.
  - `canRefund` goes false after a refund, because the refreshed record says so.
  - A paid-outside refund sends `paidOutside`, with an optional amount. An ordinary refund sends no `paidOutside` key.
  - Typed amounts are normalized to two places (`12.5` becomes `12.50`, `7` becomes `7.00`).
  - A failed refund returns a `warning` notice containing "press Mark returned".
  - `settleable` lists the hand-paid refunds the server names and drops one once it is settled.
  - An order with no payments, or no order id, offers nothing. With no order id, `refund()` resolves `undefined`.

## Relationships
- **`../composables/use-order-refund`**: the unit under test.
- **`@/infrastructure/http`** (`src/infrastructure/http/index.ts`): `orvalMutator` is mocked, so no real HTTP happens. Tests also inspect its calls.
- **`tests/support/unit/orval-fixture-schema.ts`**: `parseOrvalFixture` validates each stubbed response against the method and url.
- **`tests/support/unit/fixtures.ts`**: provides `aProblem`, which builds the error-envelope rejections.
- **`tests/support/unit/wire-modules.ts`**: `wireModulesIntoCore()` is called at module load, before the mocks and tests.
- **`payment-fixtures.ts`** (same `tests` folder): supplies `aPayment`, which `payment()` wraps.

## Notes
- Each test sets up a fresh Pinia in `beforeEach`.
- Only the "refusal as a warning" test calls `loadLocale('en')`, because it asserts on translated text.
- The first test uses `flushPromises()` and the others use the single-tick `settled()`.
- The 404 stub rejects with the API's error envelope on purpose. The store reads `status` from it to tell "no payment yet" apart from a real failure.
