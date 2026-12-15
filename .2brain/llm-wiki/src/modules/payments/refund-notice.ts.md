---
source: src/modules/payments/refund-notice.ts
source_sha256: 792f813305161f32db9a7273001f26028576109c9c7f263495bd3cd4440b7eee
context_sha256: 7aeb11e905898f39e4531225e99383513d2796fc77c0e3858ed862f31be9ddc7
generated_at: 2026-12-14T12:12:00.093460+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/payments/refund-notice.ts

## Purpose
Builds the toast shown to the operator after they request a refund. It centralizes the wording and severity so every screen that requests refunds (payment drawer, order page, return page) reports a refused card refund the same way, instead of each deciding on its own.

## Key elements
- `refundNotice(t, refund, settleRefundByHand, doneKey)`: returns a `RefundNotice` for the refund just requested.
  - `t`: the caller's translate function.
  - `refund`: the record the request wrote (`id`, `status`, `failureReason`), or `undefined` if the answer carried none.
  - `settleRefundByHand`: the payment's `actions.settleRefundByHand` list of refund ids, re-read after the request.
  - `doneKey`: the per-screen i18n key for a refund that went through.
- `RefundNotice` (interface): `{ text, type }`. `text` is already translated. `type` is an `EToastType`, either `SUCCESS` or `WARNING`.
- `Translate` (internal type): `(key, parameters?) => string`.

## Behavior
- `pending` refund: `SUCCESS` toast with `refund-notice.recorded`.
- Anything other than `failed` (including no refund at all): `SUCCESS` toast with `t(doneKey)`.
- `failed` refund: `WARNING` toast with `refund-notice.refused`, filled with two parameters:
  - `reason`: `payments-list-page.failure-reason-<failureReason>`, or `refund-notice.no-reason` if there is no reason.
  - `next`: `refund-notice.settle-by-hand` if the refund id is in `settleRefundByHand`, otherwise `refund-notice.retried`.

## Relationships
- `src/modules/payments/components/PaymentDrawer.vue` and `src/modules/payments/composables/use-order-refund.ts` are the likely callers that supply `t`, the refund record, and `doneKey`. The module doc names the payment drawer as one of the three screens.
- `src/modules/payments/index.ts` is the module entry point in the graph.
- `src/modules/payments/tests/refund-notice.spec.ts` is the spec for this file.
- Imports `EToastType` from `@guebbit/vue-toolkit` and the `Refund` type from `@types`.

## Notes
- The server decides and the client copies. A provider-refused refund is a normal answer (201 with a `failed` record). Whether the operator can settle it by hand comes from `actions.settleRefundByHand`, and this file does not re-derive that rule.
- The failure-reason wording uses keys under `payments-list-page.*`, not `refund-notice.*`.
- The function is pure: it returns the notice and does not show the toast itself.
