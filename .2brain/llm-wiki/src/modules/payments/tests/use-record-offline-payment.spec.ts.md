---
source: src/modules/payments/tests/use-record-offline-payment.spec.ts
source_sha256: 6c930bf79f3d95d2be5f961c793f9f9b758714191c5b66d550a507f4f3109eb8
context_sha256: e12a49a14638afadf0ec43b995c8bc9114449b6301e155a8295cff9abacb7630
generated_at: 2026-12-14T12:18:24.218996+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/payments/tests/use-record-offline-payment.spec.ts

## Purpose
Vitest spec for `useRecordOfflinePayment`, the composable behind the operator's "record it by hand" control. It is internal to the payments module: only `RecordOfflinePaymentForm` calls it, and the barrel doesn't export it. The spec pins that the composable decides nothing about when recording is allowed. It makes the call and mirrors the API's answer, as `useOrderRefund` does for refunds. Rejections such as a 409 for a non-pending order or an in-flight card charge are left for the caller to show as a toast.

## Key elements
- **`PAYMENT`**: a cash payment built with `aPayment` (`id: 'p1'`, `userId: 'u1'`, `provider: 'manual'`, `method: 'cash'`, `reference: 'till-1'`). It is the canned success body.
- **`responses`**: a mutable map keyed by `"METHOD /url"`. `beforeEach` resets it to `{ 'POST /orders/o1/payments': PAYMENT }`.
- **`Declined` / `isDeclined`**: the shape (`status`, `code`, `message`) and type guard for a stubbed API refusal. A response with `code` and `status` keys makes the mocked call reject.
- **`rejectWith(status, message, code)`**: returns `Promise.reject(aProblem(...))`, the error envelope the client rejects with. The spec's comment calls it the only shape the composable catches.
- **`vi.mock('@/infrastructure/http')`**: replaces `orvalMutator`.
  - It looks up the response by `METHOD url`.
  - A missing key rejects with a 404 `NOT_FOUND`.
  - A `Declined` entry rejects with its own status, code and message.
  - Anything else resolves through `parseOrvalFixture`.
- **Tests** (`describe('useRecordOfflinePayment')`):
  - Records the payment. It calls `recordOfflinePayment({ method: 'cash', reference: 'till-1' })` with order id `'o1'`.
  - Lets a refusal through. A 409 `PAYMENT_IN_FLIGHT` rejects with `status: 409` and `errors: [{ code: 'PAYMENT_IN_FLIGHT' }]`.
  - Does nothing without an order id. With `ref(undefined)` it resolves to `undefined`, so it never calls a broken URL.

## Relationships
- Tests `useRecordOfflinePayment` from `src/modules/payments/composables/use-record-offline-payment.ts`.
- `src/modules/payments/tests/payment-fixtures.ts` supplies `aPayment`.
- `tests/support/unit/wire-modules.ts` supplies `wireModulesIntoCore()`, which is called at module load, before the mock and the tests.
- `tests/support/unit/orval-fixture-schema.ts` supplies `parseOrvalFixture`, which validates the success body against the endpoint's schema for the method and URL.
- `tests/support/unit/fixtures.ts` supplies `aProblem`, which builds the rejection envelope.

## Notes
- The first test's assertion only checks that the `responses` entry is defined. Despite its title, it doesn't check the payments store or the call's result.
- A fresh Pinia is installed and mocks are cleared before each test.
- Any request without a stub rejects with a 404, so an unexpected URL fails visibly.
