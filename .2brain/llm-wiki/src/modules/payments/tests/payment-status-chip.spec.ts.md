---
source: src/modules/payments/tests/payment-status-chip.spec.ts
source_sha256: 991c0cac3c7f9707e1dd454059c06d5b1bbe3654e214ddbc97b471ad2abf3bdc
context_sha256: 95fc5c3c246a0e336f4f6606cd6fdc5479d56123ce60eba68b89e5233316e132
generated_at: 2026-12-14T12:15:53.075199+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/payments/tests/payment-status-chip.spec.ts

## Purpose
Vitest unit spec for the `PaymentStatusChip` component. It checks two things: a status listed in the contract renders its English label, and a status this build doesn't know (as a newer backend might send) renders as its raw wire value instead of a translation key. This follows the backward-compatibility rule in `CLAUDE.md` to tolerate unknown enum values.

## Key elements
- `chipText(status)`: helper that mounts `PaymentStatusChip` with the `status` prop, using the `vuetify` and `i18n` plugins. It returns the text of the `[data-test="payment-status"]` element.
- Test `names a status the contract lists`: expects `'refund_pending'` to render `'Refund pending'`.
- Test `shows a status this build has no wording for as its wire value`: expects `'chargeback_lost'` to render `'chargeback_lost'`. A `@ts-expect-error` suppresses the type error from passing a status outside `PaymentDisplayStatus`.
- `beforeAll(() => loadLocale('en'))`: loads the English locale before the tests run.
- Top-level `wireModulesIntoCore()` call: sets up module wiring before mounting.

## Relationships
- `src/modules/payments/components/PaymentStatusChip.vue`: the component under test. The spec relies on its `status` prop and its `data-test="payment-status"` element.
- `tests/support/unit/wire-modules.ts`: provides `wireModulesIntoCore`, which the spec calls once at module load. It is imported by relative path with a `.ts` extension.
- It also imports `i18n` and `loadLocale` from `@/i18n`, `vuetify` from `@/ui/vuetify`, and the `PaymentDisplayStatus` type from `@types`.

## Notes
- The unknown-status test depends on the `@ts-expect-error` line. If the type is ever widened to accept arbitrary strings, that directive will itself fail type-checking.
- The expected text is hard-coded English, so the tests depend on the `en` locale's wording for `refund_pending`.
