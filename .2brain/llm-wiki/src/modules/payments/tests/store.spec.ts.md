---
source: src/modules/payments/tests/store.spec.ts
source_sha256: 3a98f12e3c48c4be3afc474958dffc858b760af3a6d7ddf7fe4458c6002e9392
context_sha256: 59023cd419ddd1b1e7f07e8928fe401880b71b2ee44e1e29ff2ec9f97101aa21
generated_at: 2026-12-19T11:38:17.276301+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/payments/tests/store.spec.ts

## Purpose
Vitest spec for the payments Pinia store (`usePaymentsStore`). It mocks only the transport (`orvalMutator`), so the generated API client and the store run for real. It pins the PSP call sequence (create intent, confirm with the provider's method reference, sync to resolve a challenge). It also pins the rule that absence is an answer: a 404 on the read yields `undefined`, while any other failure still rejects.

## Key elements
- **`vi.mock('@/infrastructure/http')`**: replaces `orvalMutator` with a router keyed on `"METHOD /url"`, backed by the `responses` map.
  - A missing key rejects with 404.
  - An `Error` rejects with 500.
  - A `Declined` object rejects with its own status, code and message.
  - Anything else resolves through `parseOrvalFixture`.
- **`rejectWith` / `aProblem`**: builds the error envelope that `onResponseReject` produces. The store reads `status` off this envelope to tell "no payment yet" from a real failure.
- **`Declined` / `isDeclined`**: stubs an API-level refusal (`{ status, code, message }`), as opposed to an `Error`, which stubs a transport failure.
- **`PAYMENT`**: an `aPayment` fixture with status `requires_confirmation`.
- **`requestedUrls()` / `idempotencyKeyOf(suffix)`**: helpers that read the mock's call log for URLs and the `Idempotency-Key` header.
- **`beforeEach`**: creates a fresh Pinia, clears mocks, and seeds default happy-path responses for the intent, confirm, sync, order-payments list and payment read.
- **Test groups visible in the file:**
  - `fetchMethods`: mirrors the API's methods, including card-only.
  - `fetchPaymentForOrder`: mirrors the API answer, treats an empty list as `undefined`, and lets a 500 reject.
  - `payForOrder`:
    - Calls the intent then confirm, in that order.
    - Sends no `Idempotency-Key` on the intent, but sends one on confirm.
    - Sends only `paymentMethodRef`, validated with `contractRequest(schemas.ConfirmPaymentBody, …)`.
    - Lets a `PAYMENT_DECLINED` 409 propagate.
    - Resolves on `requires_action`.
  - `finishAtProvider`:
    - Calls the sync endpoint.
    - Rejects on a 409 refusal.
    - Re-reads `/orders/order-1/payments` after a declined sync, before rejecting.
    - Does not re-read on an unrelated refusal such as 429.
  - `recordOfflinePayment`: the visible portion covers sending the method and reference and mirroring the settled payment.

## Relationships
- `src/modules/payments/store.ts`: the unit under test (`usePaymentsStore`).
- `src/infrastructure/http/index.ts`: its `orvalMutator` export is mocked and inspected.
- `src/modules/payments/tests/payment-fixtures.ts`: supplies `aPayment`.
- `tests/support/stub.ts`: `asStub` is imported.
- `tests/support/unit/fixtures.ts`: supplies `aProblem`, used to build reject envelopes.
- `tests/support/unit/orval-fixture-schema.ts`: `parseOrvalFixture` validates canned responses, and `contractRequest` validates request bodies against the generated schemas.
- `tests/support/unit/wire-modules.ts`: `wireModulesIntoCore()` is called at load time.

## Notes
- Canned responses are parsed against the Orval contract, so a fixture that breaks the schema fails the test.
- Only 404 counts as "no payment"; the spec says swallowing other errors could show the pay form for an already-paid order.
- A 3-D Secure challenge resolves rather than rejects. The caller then runs the sync instead of showing an error toast.
- Mock call-log helpers rely on `vi.clearAllMocks()` in `beforeEach` to reset between tests.
