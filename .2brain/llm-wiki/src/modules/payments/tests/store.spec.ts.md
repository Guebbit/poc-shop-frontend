---
source: src/modules/payments/tests/store.spec.ts
source_sha256: a0dda684fde45909b36e23f78cfd269ba44202176824ac0cce2b3dabd70a6ddc
context_sha256: 59023cd419ddd1b1e7f07e8928fe401880b71b2ee44e1e29ff2ec9f97101aa21
generated_at: 2026-12-14T12:17:39.936047+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/payments/tests/store.spec.ts

## Purpose
Vitest spec for the payments Pinia store (`usePaymentsStore`). The transport is mocked: `orvalMutator` is replaced by a router keyed on `METHOD /url`, while the generated API client and the store are real. It pins the PSP call sequence (create intent, confirm with the provider's method reference, then sync to resolve a challenge). It also pins that "absence is an answer": a 404 on the payment read leaves `undefined`, and any other failure still rejects.

## Key elements
- **`responses`**: a per-test map of `METHOD /url` to a canned response. `beforeEach` resets it to a happy path: create, confirm, sync, list-for-order and get-by-id all return a `succeeded` payment.
- **`vi.mock('@/infrastructure/http')`**: stubs `orvalMutator` with these rules:
  - An unknown key rejects with 404.
  - An `Error` entry rejects with 500.
  - A `Declined` entry (`{ status, code, message }`) rejects with that status and an `errors[].code`.
  - Anything else resolves through `parseOrvalFixture`.
- **`rejectWith(status, message, code)`**: builds the rejection with `aProblem`, the envelope `onResponseReject` produces. The store reads `status` off it to tell "no payment yet" from a real failure.
- **`Declined` / `isDeclined`**: type and guard for stubbed API-level refusals, as opposed to transport errors.
- **`requestedUrls()`** and **`idempotencyKeyOf(suffix)`**: helpers that read the mock's recorded calls (URL order, and the `Idempotency-Key` header).
- **`PAYMENT`**: a `requires_confirmation` fixture built with `aPayment`.
- **Test groups** (the visible part of the file):
  - `fetchMethods`: mirrors the API's methods, including card only.
  - `fetchPaymentForOrder`:
    - mirrors the API's answer;
    - an empty list gives `undefined`;
    - a 500 rejects.
  - `payForOrder`:
    - calls `/payments`, then `/payments/payment-1/confirm`;
    - sends no `Idempotency-Key` on the intent but does on the confirm;
    - the confirm body is only `{ paymentMethodRef }`, checked with `contractRequest`;
    - a 409 `PAYMENT_DECLINED` propagates;
    - a `requires_action` challenge resolves and leaves the payment in flight.
  - `finishAtProvider`:
    - calls sync;
    - a refusal propagates;
    - on a declined sync it re-reads `/orders/order-1/payments` before rejecting;
    - on a 429 `RATE_LIMITED` it does not re-read.
  - `recordOfflinePayment`: starts with a test that sends the method and reference and mirrors the settled payment. The visible part of the file ends before the rest of the group.

## Relationships
- **`src/infrastructure/http/index.ts`**: `orvalMutator` is replaced wholesale with the router mock. The spec imports it to inspect its recorded calls.
- **`tests/support/unit/fixtures.ts`**: provides `aProblem`, which builds the rejection envelope.
- **`tests/support/unit/orval-fixture-schema.ts`**: `parseOrvalFixture` validates canned responses against the contract. `contractRequest` validates the confirm request body against a schema.
- **`tests/support/unit/wire-modules.ts`**: `wireModulesIntoCore()` is called at load time to wire modules into core.
- **`tests/support/stub.ts`**: imports `asStub`. The visible part of the file doesn't use it.

## Notes
- Canned responses are parsed against the API contract. A fixture that doesn't match the schema fails the test rather than silently passing.
- A 404 means "no payment yet" only on the read. A 500, or a contract-validation failure, must reach the caller. Swallowing it would render the pay form for an order that may already be paid.
- A `requires_action` confirm response is not a failure. The store must resolve, and the caller then runs the sync.
- The intent request deliberately carries no `Idempotency-Key`, because a stored replay would leak a secret. The confirm request does carry one.
- The test is written to catch a payload containing anything card-like. With a live provider the card is tokenised in the provider's iframe.
