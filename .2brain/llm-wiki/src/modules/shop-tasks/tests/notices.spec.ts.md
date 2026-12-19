---
source: src/modules/shop-tasks/tests/notices.spec.ts
source_sha256: f4198c022939e9fa094bda190af7cbfa619f2be298ec2258305cc03b2033aa09
context_sha256: 5ef6b7e366f104b64fa6307656d01828ecc10e9d25858eb4ea81115e03e9c30f
generated_at: 2026-12-19T11:43:17.452283+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/shop-tasks/tests/notices.spec.ts

## Purpose
Vitest spec for the shop's notice codes, as declared in the `shopNotices` registry. For each code it checks which dictionary entry the notice reaches, which facts are passed to it, and which route and params it links to. A stub translator prints `key|name=value…`, so assertions check the entry reached and not the English wording.

## Key elements
- `translate`: stub translator that returns `key`, or `key|name=value|…` in the order the named values were given.
- `context`: a `NoticeContext` with `preferred: ['en']`, the stub translator, `formatDate` (appends `!`) and `formatDay` (appends `#`). The suffixes show which formatter ran.
- `full(facts)`: wraps a case's `{ code, params }` in a complete `Notification` row (id, audience, severity, createdAt) using the `asStub` helper.
- `entryOf(notice)`: looks up `shopNotices[code]` and throws if the code isn't declared.
- `describeOf(facts, preferred?)`: calls the entry's `describe` with the row and the context, optionally overriding the preferred languages.
- `delayed`, `lost`, `held`: builders for the late-preorder, lost-parcel and fulfillment-held cases.
- `name(titles, preferred)`: calls `productName` with the stub translator.
- Test groups:
  - `productName`:
    - Picks the reader's language first, then the main language, then any non-empty name.
    - Skips empty names.
    - Falls back to `shop-tasks.unknown-product`.
  - Registry: asserts exactly 21 codes, all prefixed `shop-tasks.`.
  - Buyer notices:
    - Cart-line-removed, wishlist-item-removed and stock-alert name the product.
    - Cart-merge-refused lists each refused line, joined with `; `, and falls back to the `-bare` entry when there are no lines.
    - A table of `target` results: Cart, Wishlist, Cart and `ProductTarget` with `{ id }`.
    - Late preorder (`fulfillment-delayed`): the dated and `-undated` variants, and a link to `OrderTarget`.
    - Fulfillment hold: the `check_address` and `delayed` variants, an optional message, and a link to `OrderTarget`.
    - Lost parcel (`shipment-lost`): `lost` and `damaged` reasons, an owed-items sentence only when the date is present, an optional message, and a link to `OrderTarget`.
  - Staff notices:
    - `purchase-hold-placed` formats `until` with `formatDate` and links to `HeldAccounts`.
    - `return-requested` is also covered; the visible content cuts off partway through its case.

## Relationships
- Imports `shopNotices` from `../notices` (the registry under test) and `productName` from `../describe`.
- Uses the `NoticeContext` type from `@/modules/notifications`, the module that supplies the context a notification bell passes to each entry.
- Uses the `Notification` type from `@types`.
- The cross-cutting specs, the script tooling and the other module specs in the graph neighbors list aren't imported here, so I can't describe how they interact with this file.

## Notes
- The expected count is a hard-coded 21 (`toHaveLength(21)`), so adding or removing a shop notice code means updating this test.
- Route names such as `OrderTarget`, `ProductTarget`, `HeldAccounts`, `Cart` and `Wishlist` are asserted as literal strings, so renaming a route breaks these cases.
- `full` uses a single cast through `asStub`. The case literals are type-checked at the entries, not in the helper.
