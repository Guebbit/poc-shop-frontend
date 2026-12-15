---
source: src/modules/orders/domain/timeline.ts
source_sha256: 687c17b123556d0e58a74e7cf1b64d22947afe073f9599e4f72bdce5da143047
context_sha256: a9dee15d0a01a9bb32fae8bf6c9017e3cffc8a248708a9862539eb44f6918165
generated_at: 2026-12-14T11:53:43.311617+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/orders/domain/timeline.ts

## Purpose
Pure domain logic that turns an order timeline row from the API into the two strings the UI shows: a title and an optional detail line. Translation and formatting are injected through `TimelineTools`, so the file has no Vue or i18n dependency. The same function can serve the component and a plain unit test.

## Key elements
- `OrderTimelineType`: union of every `type` value across the `OrderTimelineEntry` variants from `@types`.
- `DataOf<T>` (internal): distributive conditional type that gives the contract's `data` shape for a specific timeline type.
- `TimelineTools`: injected helpers.
  - `t` translates a key.
  - `has` checks whether a key exists.
  - `money` formats an amount and currency.
  - `day` formats a `YYYY-MM-DD` shop day.
  - `utcDate` formats an ISO date as its UTC day.
- `TimelineLine`: result shape, `{ title, detail? }`.
- `codeLabel`, `coded`, `plain`, `causeNote` (internal): fragment helpers.
  - `codeLabel` translates a code through a key prefix and falls back to the raw code when the dictionary has no entry.
  - `coded` and `plain` build `Label: value` fragments and return `undefined` when the value is absent.
  - `causeNote` returns a cause sentence only when the dictionary has wording for that cause.
- `DetailBuilder<TData>` (internal): function from `(tools, data)` to a list of fragments, some of which may be `undefined`.
- Shared builders (internal): `statusMove`, `refundParts`, `disputeParts`, `returnReason`, `documentNumber`, `dateMove`, `delayNotice`, and `amountOf`.
- `DETAILS` (internal): a mapped table keyed by timeline type, each entry a `DetailBuilder` typed to that type's own `data`. The table is optional per key, so types without an entry show only a title. It covers these types:
  - `paid`
  - `delivered`
  - `canceled`
  - `status_overridden`
  - the `refund_*` types
  - `dispute_opened` and `dispute_closed`
  - the `shipment_*` types
  - `fulfillment_held`
  - `return_requested` and `return_approved`
  - `invoice_issued`, `credit_note_issued` and `invoice_corrected`
  - `release_date_moved`
  - `delay_notice_sent`
- `detailsOf`: generic lookup that keeps `DETAILS[type]` and `data` paired. It returns `[]` when the type has no builder.
- `describeTimelineEntry(entry, tools)`: the only runtime export. The title is `order-timeline.type-<type>`. The detail is the defined fragments joined with ` · `, and `detail` is omitted when there are none.

## Relationships
- `src/modules/orders/components/OrderTimeline.vue` is the consuming component. It is the "component" the header comment refers to, which supplies `tools`.
- `src/modules/orders/domain/index.ts` sits beside this file in the domain folder. This file doesn't import it.
- `src/modules/orders/tests/timeline-domain.spec.ts` can call `describeTimelineEntry` with stub tools, because the function is pure.
- It imports only the `OrderTimelineEntry` type from `@types`. A renamed or retyped field in the contract therefore fails to compile here.

## Notes
- Audience filtering is not done here. The header says the server decides who may read a row and sends it as `entry.audience`.
- Codes missing from the dictionary (for example a newer API code or a shop-added payment method) are shown raw instead of being dropped.
- A canceled row's cause appears only when `order-timeline.cause-<cause>` exists. Ordinary causes are already conveyed by `by`.
- `dateMove` renders an absent date as the `order-timeline.date-none` text.
- Adding a new timeline type needs no change here to get a title (the key is derived from the type), but its detail needs a new `DETAILS` entry.
