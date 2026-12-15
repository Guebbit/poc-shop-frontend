---
source: src/modules/orders/tests/timeline-domain.spec.ts
generated_at: 2026-12-14T12:03:11.585723+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/orders/tests/timeline-domain.spec.ts

## Purpose
Vitest spec for the pure (non-UI) half of the order timeline. It checks the detail line each timeline entry type produces from its `data`, and that the en/it locale dictionaries name every timeline type. It also covers how an export error is mapped to a refusal reason. The tools passed in are fakes that echo their key and arguments, so the tests assert WHAT is said, not the exact wording.

## Key elements
- `tools` — a fake `TimelineTools`. `t` prints `key(value,...)`. `has` returns true for every key except those containing `unknown`. `money` returns `"amount currency"`. `day` returns `day:<iso>`. `utcDate` returns `utc:<iso>`.
- `row` — the base fields every entry carries (`id`, `at`, `audience: 'buyer'`). Each case adds its own `type` and `data`.
- `allTypes` — every timeline type, read from the variants of the generated `GetOrderTimelineResponse` schema (`@api/schemas`).
- `shipment`, `refund`, `delay` — shared fixture fragments for the ids and currency those rows always carry.
- `describe('describeTimelineEntry')` — per-type cases:
  - `shipment_lost`: shipment number plus reason.
  - `canceled`: cause line; the cause is omitted when the dictionary has no key for it.
  - `processing`: title only, with no `detail`.
  - `paid`: payment method label.
  - Refunds (`refund_settled`, `refund_failed`, `refund_canceled`): amount, currency and reason; `refund_failed` also adds the failure reason.
  - `dispute_opened`: amount, status and reason.
  - `fulfillment_held`: an unknown reason code is shown raw.
  - `status_overridden`: from/to move.
  - `delivered`: withdrawal deadline formatted with `utcDate`.
  - `shipment_shipped`: parcel number plus tracking code, skipping a missing code.
  - `invoice_issued` and `invoice_corrected`: invoice number, plus the credit note that cancelled the old invoice.
- `describe('the preorder rows')` — `release_date_moved` shows from/to, with `order-timeline.date-none` for a missing end. `delay_notice_sent` shows the expected date, or no detail without one.
- `describe('timeline dictionaries')` — for `en` and `it`, `order-timeline` must contain a `type-<type>` key for every type in `allTypes`. It also checks that the Italian `type-paid` string differs from the English one.
- `describe('exportRefusalOf')` — 429 gives `'rate-limited'`. 422 with code `ORDER_EXPORT_TOO_LARGE` gives `'too-large'`. Any other 422 code, other statuses and `undefined` give `undefined`.

## Relationships
- Imports `describeTimelineEntry`, `exportRefusalOf` and the `TimelineTools` type from `../domain`, which resolves to `src/modules/orders/domain/index.ts`. That index is the entry point for the code under test: the timeline logic in `src/modules/orders/domain/timeline.ts` and the export-refusal logic in `src/modules/orders/domain/export-refusal.ts`.
- Uses the generated `GetOrderTimelineResponse` schema from `@api/schemas` so the type list follows the API contract.
- Also reads the `en.json` and `it.json` locale files from `../locales` to check dictionary coverage.

## Notes
- Because `allTypes` comes from the generated schema, adding a type to the contract fails the dictionary test until both locale files get a `type-<type>` key.
- `has` is how tests simulate a missing dictionary entry. An example is the `erasure` cause, which overrides `has` to hide `order-timeline.cause-erasure`.
- Several test titles mention audience (for example "for staff"), but the cases only exercise the `buyer` row base. The audience table named in the module doc is not asserted directly in this file.
