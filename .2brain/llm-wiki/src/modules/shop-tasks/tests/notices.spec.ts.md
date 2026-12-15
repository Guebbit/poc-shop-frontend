---
source: src/modules/shop-tasks/tests/notices.spec.ts
source_sha256: f4198c022939e9fa094bda190af7cbfa619f2be298ec2258305cc03b2033aa09
context_sha256: 56e4e46e72bafb54158cc82069236c748a0c4e7963a150d83387e279e3dda0c1
generated_at: 2026-12-14T12:42:32.072143+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/shop-tasks/tests/notices.spec.ts

## Purpose
Vitest spec for the shop's notice codes as declared in the `shopNotices` registry. For each code it checks which dictionary entry is reached, with which named facts, and which route and params the notice links to. A stub translator prints `key|name=value…`, so assertions check the entry reached rather than English wording. It also tests `productName`.

## Key elements
- `translate`: stub translator. It returns the bare key, or `key|name=value|…` in the order the named values were given.
- `context`: a `NoticeContext` with `preferred: ['en']`, the stub `translate`, `formatDate` (appends `!`) and `formatDay` (appends `#`). These suffixes show that the formatters ran.
- `full(facts)`: wraps a case's `{ code, params }` in a complete `Notification` envelope (`id: 'n1'`, `audience: 'own'`, `severity: 'info'`, fixed `createdAt`) via `asStub`.
- `entryOf(notice)`: looks up `shopNotices[code]` and throws if the code isn't declared.
- `describeOf(facts, preferred?)`: runs the entry's `describe` with the context and an optional language list.
- `delayed`, `lost`, `held`: builders for the late-preorder, lost-parcel and fulfillment-held cases.
- `name(titles, preferred)`: calls `productName` with the stub translator.
- Test groups:
  - `productName`: preferred language first, then fallback to the main language. It skips empty names, then uses any available name. When none is usable it returns `shop-tasks.unknown-product`.
  - Registry size: exactly 21 codes, all prefixed `shop-tasks.`.
  - Buyer notices:
    - Cart-line, wishlist and stock-alert notices name the product.
    - Cart-merge-refused lists each refused line, joined with `; `. It uses a bare sentence when no lines are given.
    - Link targets: `Cart`, `Wishlist` and `ProductTarget` (with `id`).
    - Late preorder: dated and undated variants. It targets `OrderTarget`.
    - Fulfillment hold: `check_address` and `delayed` sentences, plus an optional shop message. It targets `OrderTarget`.
    - Lost or damaged parcel: per-reason sentence. An owed-items sentence appears only with its date, and an optional message follows. It targets `OrderTarget`.
  - Staff work notices: purchase-hold-placed uses a reader-formatted `until` and targets `HeldAccounts`. return-requested needs no extra facts and opens the return. The visible content ends partway through this group.

## Relationships
- Imports `shopNotices` from `../notices` (the registry under test) and `productName` from `../describe`.
- Uses the `Notification` type from `@types`, and the `NoticeContext` type from `@/modules/notifications`, which is the context a bell passes to each entry.
- The graph also lists other specs, such as `notifications-bell.spec.ts`, and the cross-cutting specs under `tests/cross-cutting/`. The visible content shows no direct interaction with them.

## Notes
- `full` casts once through `asStub`. The case literals are typed against the contract at the entries, not in the helper.
- The count test (21) will fail whenever a shop notice code is added or removed.
- Several target cases use `as const` so code and params stay narrowly typed.
