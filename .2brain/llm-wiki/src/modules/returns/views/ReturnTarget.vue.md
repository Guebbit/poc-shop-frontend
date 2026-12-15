---
source: src/modules/returns/views/ReturnTarget.vue
source_sha256: 669e78a9a9978730fd028518d1ddf9870027d8fc2881552cd62926585741ab5b
context_sha256: 3a96acb88437b0171e2b3e3115cf75ce71259e212efeeaf4eacbfb722164ec42
generated_at: 2026-12-14T12:40:13.333213+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/returns/views/ReturnTarget.vue

## Purpose
The detail page for a single return. It shows the return's reason, status, creation time and (once the full record is loaded) postage, request details, remedy, refund, deductions, decline info and line items. Staff also get action controls. It loads the return by route id, forces one fresh read on arrival, and sends the user to the Error page if the record is missing or forbidden.

## Key elements
- **Named script block**: `export default { name: 'ReturnTargetPage' }` gives the SFC a stable name for devtools and `<KeepAlive>`. It sits beside `<script setup>`, which can't declare a name.
- **`id` prop**: the optional route return id.
- **`watchReturn(() => id, { onError: onMissingRecord })`**: from the returns store. It selects and fetches the return whenever the id changes.
- **`currentReturn`**: the selected return, taken from the store via `storeToRefs`. It may be a list-seeded `ReturnListItem`, which is only a preview.
- **`detail`**: a computed that returns `currentReturn` only when `isWholeReturn` passes. Everything beyond the header, status and created date, including the lines, waits for it.
- **`refresh`**: calls `fetchReturn(id, { forced: true })` and sends failures to `onMissingRecord`. It runs in `onMounted` and again on the `changed` event from `ReturnStaffActions`.
- **`orderTo`**: computed from `useOrderLink()` for the return's `orderId`. It is empty when the build ships no order page.
- **`historyTo`**: from `useHistoryLink`. It links to the audit log filtered on the return, and is hidden without `read:AuditLog` or on builds with no audit log.
- **Template**: built from `ItemDetailLayout`, `ItemDetailHero`, `CardDetail` and `ItemDetailField`.
  - The hero title is the translated reason, with a page-title placeholder until a return is loaded. The description is the note and the eyebrow is the return id.
  - Conditional fields cover:
    - stated vs. requested date, with the channel when stated
    - opened-by-staff
    - policy exceptions
    - preferred remedy and remedy
    - received date
    - refund
    - handling deduction, shown only when it is greater than 0
    - decline reason and message
  - The line list shows each line's `title × quantity` and its total, computed with `multiplyDecimal(unitPrice, quantity)`.
  - The actions slot holds `ReturnStaffActions`, an order button, a History button and a back-to-list button. Only the start of the back-to-list button is visible here (`routerLinkI18n({ name: 'ReturnsList' })`).

## Relationships
- **`src/modules/returns/store.ts`**: `useReturnsStore` supplies `watchReturn`, `fetchReturn` and `currentReturn`.
- **`src/modules/returns/domain/whole-return.ts`**: `isWholeReturn` tells a full record from a list preview.
- **`src/modules/returns/components/ReturnStaffActions.vue`**: mounted with `:item="detail"` only on the full record. Its `changed` event triggers `refresh`.
- **`src/modules/returns/tests/return-target.spec.ts`** and **`src/modules/returns/tests/return-target-history.spec.ts`**: the specs for this page and its History link. The `data-test` attributes in the template (such as `return-status` and `return-history`) are the test hooks.

## Notes
- The list seeds the cache with items that carry no lines, so the detail read is always made once, forced past the cache.
- `ReturnStaffActions` reads `item.lines` in its setup, which is why it mounts only when `detail` exists.
- The policy-exceptions field is gated on `session.can('read', 'Return')`. The comment says only staff see the exceptions a staff-opened return recorded.
- Missing-record handling comes from `useMissingRecord`. Both the watch and `refresh` use it.
