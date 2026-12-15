---
source: src/modules/shop-tasks/notices.ts
source_sha256: 4d697f0865c3536ac3e8099ef7b22e0648511502b0f13a0f687c03108976c159
context_sha256: e26efbe188ae526c9986431d808365e027ac8477f367b2ef9f0142aef2fe082d
generated_at: 2026-12-14T12:41:36.246128+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/shop-tasks/notices.ts

## Purpose
Defines the notification codes the shop module owns, as `AppNotice` entries. Each entry says how a code reads (`describe`) and which screen it links to (`target`). The notification bell doesn't know these codes and looks them up in the registry, which the module's `setup` fills from this file.

## Key elements
- `shopNotices` (exported): `Record<string, AppNotice<Notification>>` keyed by notice code. It has three groups:
  - **Buyer notices:** `cart-line-removed` and `wishlist-item-removed` link to `Cart` and `Wishlist`. `stock-alert` links to `ProductTarget`. `cart-merge-refused` links to `Cart`. `fulfillment-delayed`, `fulfillment-held` and `shipment-lost` link to `OrderTarget`.
  - **Staff record notices:** `staff.purchase-hold-placed` links to `HeldAccounts`. `staff.return-requested` links to `ReturnTarget`. `staff.outcome-unknown` is described by `describeOutcomeUnknown` and linked by `outcomeUnknownTarget`.
  - **Staff summary rows:** all codes in `SUMMARY_CODES`, spread in from `summaryNotices`.
- `SUMMARY_CODES` / `SummaryCode`: the 11 `shop-tasks.staff.*` count-only codes (transfers due, preorders late, low stock, unshipped, stale refunds, and so on).
- `summaryNotice`: one shared entry for every summary code. It translates the code with `{ n: params.count }` and links to `{ path: params.work }`.
- `orderTarget`: shared target for the three buyer order notices. It returns `{ route: 'OrderTarget', params: { id: orderId } }`.
- `describeOutcomeUnknown`: builds the text for an unknown-outcome write from its operation, subject and start time. For `refund` and `ship` the subject is wrapped as "order no. …" (`shop-tasks.outcome-order`). Otherwise it uses the plain `subjectName`. The date is passed through `formatDate`.
- `outcomeUnknownTarget`: sends `receive-stock` and `adjust-stock` to `InventoryLedger`. Every other operation goes to `OrderTarget` using `subjectId`.

## Relationships
- `src/modules/shop-tasks/describe.ts` supplies the `ShopNotice` type and the describers `describeProduct`, `describeMergeRefused`, `describePreorder`, `describeHeld` and `describeLost`.
- `src/modules/shop-tasks/module.ts`: the module's `setup` registers `shopNotices`.
- `src/modules/shop-tasks/index.ts` is a sibling in the module directory.
- `src/modules/shop-tasks/tests/notices.spec.ts` tests this file.
- Types come from `@/modules/notifications` (`AppNotice`, `NoticeContext`, `NoticeTarget`) and `@types` (`Notification`). `shortRef` is also imported from a shared formatters utility.

## Notes
- Summary rows link by `params.work`, a filtered-list path the backend names. The file calls this the single source of that choice, and the digest mail uses it too.
- `cart-line-removed` and `wishlist-item-removed` link to `Cart` and `Wishlist`, not the product page, because the product is gone and a product link would 404. `stock-alert` links to the product because it is buyable when the alert fires.
- `purchase-hold-placed` shows `shortRef(userId)` because two holds can read alike.
- `summaryNotices` is built with `Object.fromEntries`, so its type is wide and not checked per code.
