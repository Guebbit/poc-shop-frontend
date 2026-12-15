---
source: src/modules/payments/tests/payment-panel-antibot.spec.ts
source_sha256: f33f150efdc728e57bdd8610d1ff7f442ee1dba5d14cc55df9cea7b7836e8e48
context_sha256: 7f60b11b04cd43b5f544fa89496f40c4dff418ae714d83ae867bdd6bfcec9985
generated_at: 2026-12-14T12:15:36.618879+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/payments/tests/payment-panel-antibot.spec.ts

## Purpose
Vitest spec checking that `PaymentPanel` handles the antibot human-check token the way Login does. The widget appears only after the backend refuses a payment confirm for lack of a token, and the token is sent with the retry. The widget is stubbed. Its own branching is covered by `src/modules/antibot/tests/human-check.spec.ts`.

## Key elements
- `SOLVED_TOKEN` is the token (`'payment-token'`) that the stubbed widget emits once solved.
- `mountPanel(humanChecks?)` builds the test setup:
  - It sets `store.methods` to `[{ id: 'card' }]`.
  - It stubs `fetchPaymentForOrder` and `fetchMethods`.
  - It spies on `payForOrder`. The first call rejects with a 403 problem carrying `ANTIBOT_VERIFICATION_FAILED`, and later calls reject with `Error('stop here')`.
  - It mounts `PaymentPanel` with props `orderId: 'order-1'` and `orderPayable: true`, using the vuetify and i18n plugins.
  - It supplies the human-check contributions through `provideHumanChecks`.
  - The default contribution is `solvedHumanCheck(SOLVED_TOKEN)`. Passing `[]` simulates a build without `antibot`.
  - It returns `{ payForOrder, wrapper }`.
- `payTwice(wrapper)` flushes promises, then submits the form twice. The first submit is refused and the second is the retry.
- `beforeEach` sets a fresh active Pinia and loads the `en` locale.
- Tests in `describe('PaymentPanel — the antibot header')`:
  - With a human check, the first `payForOrder` call has no third argument. The retry's third argument has `headers` containing `'antibot-challenge-token': SOLVED_TOKEN`.
  - With no human check contributed, `payForOrder` is still called twice. The retry's third argument is `undefined`, so no header is sent.

## Relationships
- `src/modules/payments/components/PaymentPanel.vue` is the component under test. It is mounted and driven through its `form` submit event.
- `src/modules/payments/store.ts` supplies `usePaymentsStore`. Its `methods` state is set directly, and `fetchPaymentForOrder`, `fetchMethods` and `payForOrder` are spied on.
- `tests/support/unit/wire-modules.ts` provides `wireModulesIntoCore()`, which is called at import time.
- `tests/support/unit/human-check-stub.ts` provides `provideHumanChecks` and `solvedHumanCheck`, which stub the human-check widget through the `provide` option.
- `tests/support/unit/fixtures.ts` provides `aProblem(status, errors)`, used to build the 403 rejection.

## Notes
- The assertions read `payForOrder.mock.calls[n][2]`, so the header options are the third argument to `payForOrder`.
- The "no module contributes" test still expects two `payForOrder` calls, because the retry goes out without a token.
