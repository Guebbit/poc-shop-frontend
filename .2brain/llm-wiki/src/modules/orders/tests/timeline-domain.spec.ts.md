---
source: src/modules/orders/tests/timeline-domain.spec.ts
source_sha256: b0b99c4d2e80fc5219394f58ae20a4a3a3f2f9f503a551659c7a2ce22c97dd58
context_sha256: 1b597dca2ff3dd7538f616ae9f46ac9d0f9a677185c18356f234c076ce50d332
generated_at: 2026-12-19T11:34:07.419306+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/orders/tests/timeline-domain.spec.ts

## Purpose
Vitest spec for the pure (non-UI) half of the order timeline. It checks the detail line each timeline entry type produces from its `data`, and that the English and Italian dictionaries name every timeline type. It also checks how export errors map to a refusal reason. The tools are fakes that echo their key and arguments, so the tests assert what is said, not the exact wording.

## Key elements
- `tools` – a fake `TimelineTools`. `t` prints `key(value,...)`, `has` returns false for any key containing `unknown`, `money` prints `"amount currency"`, `day` prints `day:<iso>`, and `utcDate` prints `utc:<iso>`.
- `row` – the base fields (`id`, `at`, `audience: 'buyer'`) that every case spreads before adding its own `type` and `data`.
- `allTypes` – every timeline type, read from the variants of the generated `GetOrderTimelineResponse` schema (`@api/schemas`).
- `shipment`, `refund`, `delay` – shared id, currency and reason fixtures for the shipment, refund and delay-notice cases.
- `describe('describeTimelineEntry')` – checks the `title` and `detail` for these types:
  - shipment: `shipment_lost`, `shipment_shipped`
  - cancellation: `canceled`
  - payment: `paid`
  - refunds: `refund_settled`, `refund_failed`, `refund_canceled`
  - disputes: `dispute_opened`
  - holds and corrections: `fulfillment_held`, `status_overridden`
  - delivery: `delivered`
  - documents: `invoice_issued`, `invoice_corrected`
  - no data: `processing` has a title and no detail
- `describe('the preorder rows')` – covers `release_date_moved` (missing end shows `date-none`) and `delay_notice_sent` (shows the expected date, or no detail if there is none).
- `describe('timeline dictionaries')` – checks that the English and Italian locale JSON files each have a `type-<type>` key under `order-timeline` for every type in `allTypes`. It also checks that the Italian `type-paid` text differs from the English one.
- `describe('exportRefusalOf')` – a 429 gives `'rate-limited'`. A 422 with code `ORDER_EXPORT_TOO_LARGE` gives `'too-large'`. Any other 422 code, a 500, or `undefined` gives `undefined`.

## Relationships
- Imports `describeTimelineEntry`, `exportRefusalOf` and the `TimelineTools` type from `../domain`, which resolves to `src/modules/orders/domain/index.ts`. That index presumably re-exports `src/modules/orders/domain/timeline.ts` (timeline entry description and `TimelineTools`) and `src/modules/orders/domain/export-refusal.ts` (`exportRefusalOf`).
- Derives the full list of types from the `GetOrderTimelineResponse` schema in `@api/schemas`, so a new type in the contract fails the dictionary test until both locales name it.
- Also imports the `en` and `it` locale JSON files from `../locales` to check dictionary coverage.

## Notes
- Several details come through as dictionary keys. Examples are `order-timeline.detail-reason(...)` and the borrowed `payment-method-selector.method-card` and `orders-form.status-*` labels.
- A dictionary code the `has` check does not know is shown as-is, as in the `unknown_new_code` case. The `canceled` case shows that a cause with no dictionary sentence is left out of the detail.
- The `exportRefusalOf` cases pass only `status` and `errors`, with no other response fields.
