---
source: src/modules/payments/tests/refund-notice.spec.ts
source_sha256: a969cef177ce8de6a4b27fd2aab69eee954530e431f4c5b19d5fa834dc89c33b
context_sha256: ba26ebd464f9ef1c996537063dadc45294d0a46f6282fcaaa065294dde86bbe6
generated_at: 2026-12-14T12:17:15.994191+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/payments/tests/refund-notice.spec.ts

## Purpose
Vitest unit tests for `refundNotice`, which builds the message (text plus toast type) shown to an operator after they request a refund. The tests pin down the three outcomes: money returned, a refund on file but not yet done, or a refusal. The next step shown to the user must be the one the server names (`actions.settleRefundByHand`), not one the client works out itself.

## Key elements
- `wireModulesIntoCore()`: called at module load to set up the modules the test needs.
- `beforeEach(() => loadLocale('en'))`: loads the English locale before each test, so the assertions can use literal English strings.
- `describe('refundNotice')` has four cases:
  - **Succeeded refund:** with `status: 'succeeded'` and no settleable ids, the result is exactly `{ text: 'Refund requested', type: EToastType.SUCCESS }`. The fourth argument is the key `'payments-list-page.refund-done'`.
  - **Pending, hand-paid refund:** with `status: 'pending'` and the record id in the third argument, the text contains `Mark returned` and the type is `SUCCESS`. It is reported as on file, not done.
  - **Failed refund (`failureReason: 'declined'`):** the type is `WARNING` and the text contains `The bank declined the refund`.
    - If the id is in the third argument, the text also contains `press Mark returned`.
    - If that list is empty, the text contains `retried automatically`.
  - **Failed refund with no reason:** the text contains `no usable reason given`, so no reason is invented.

## Relationships
- Tests `refundNotice` from `src/modules/payments/refund-notice.ts`. It is called as `refundNotice(translate, refund, settleableIds, doneKey)`.
- Uses `wireModulesIntoCore` from `tests/support/unit/wire-modules.ts` for test setup.
- Uses `loadLocale` and `translate` from `@/i18n`, and `EToastType` from `@guebbit/vue-toolkit`.

## Notes
- The third argument of `refundNotice` is a list of record ids. The tests treat it as the server's list of refunds that can be settled by hand. Only ids on that list get the "Mark returned" guidance.
- The fourth argument is a translation key. It is used in the succeeded case and is a placeholder (`'x'`) in the failed cases.
- The assertions depend on exact English copy, so changing the translations can break these tests.
