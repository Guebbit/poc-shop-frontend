---
source: src/modules/shop-tasks/describe.ts
source_sha256: 234e8236c463254dc500e8762d2dc4c4060faa1d28eef68f869f8e7c42480784
context_sha256: 8f3407fa9a1c389d3afdf5779198aa62067e73a66c6462e40b71189081e31653
generated_at: 2026-12-14T12:40:59.380574+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/shop-tasks/describe.ts

## Purpose
Builds the user-facing notification sentences for shop-task notifications. The server stores only a code plus the facts needed (`params`). This module turns those into text. It is pure: the caller passes in the translate function and the reader's languages (via `NoticeContext`). Product names arrive as `titles` (a locale-to-name map copied at write time), because a notification can outlive its product.

## Key elements
- `ShopNotice<TCode>`: type that narrows the `Notification` union to the variant for one code, so each builder's `params` are typed per code.
- `productName(titles, { preferred, translate })`: picks the first non-empty title in the reader's preferred locales. Otherwise it uses any non-empty title. If the map is empty, it falls back to the `shop-tasks.unknown-product` dictionary key.
- `describeProduct`: one sentence naming a single product. It covers `cart-line-removed`, `wishlist-item-removed` and `stock-alert`, and translates `notice.code` with `{ name }`.
- `describeMergeRefused`: for `cart-merge-refused`. Each refused line is rendered through the `shop-tasks.refused-line` key (`name`, `requested`) and the lines are joined with `"; "`. With no lines it uses the `cart-merge-refused-bare` key.
- `describePreorder`: for `fulfillment-delayed`. It uses the dated or `-undated` key depending on whether `expectedAt` is set, and passes the order number, titles joined with `", "`, and the agreed and expected dates formatted by `formatDay`.
- `describeHeld`: for `fulfillment-held`. It picks the sentence by `params.notice` (`check_address` or `delayed`) and appends the shop's message line when `params.message` is present.
- `describeLost`: for `shipment-lost`. It joins, with spaces, the lost or damaged sentence (by `params.reason`), an optional "owed" line (only when both `owed` and `expectedAt` are present), and an optional shop message.
- `HELD_KEYS`, `LOST_KEYS`: dictionary-key tables for the hold and lost notices.

## Relationships
- Imports `NoticeContext` from `@/modules/notifications`, and `Notification` and `ProductTitles` from `@types`. The notification registry layer presumably consumes these builders through `notice-registry.ts`, but that wiring is not visible in this file.
- `src/modules/shop-tasks/notices.ts` and `src/modules/shop-tasks/index.ts` are graph neighbors of this file. Its builders are the kind of functions they would wire up. `src/modules/shop-tasks/tests/notices.spec.ts` covers notice behavior.

## Notes
- Translation keys in `HELD_KEYS` and `LOST_KEYS` are deliberately written as literal strings, so the unused-key check can find them. Avoid building these keys dynamically.
- Line layout for refused merges is a dictionary entry, because word order depends on the language.
- Holds never state a reason, because the server does not send one.
- `productName` checks `Boolean` on preferred matches but `!== ''` on the fallback, so both treat an empty string as no name.
