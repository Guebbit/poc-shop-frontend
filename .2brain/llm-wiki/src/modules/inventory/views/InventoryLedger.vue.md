---
source: src/modules/inventory/views/InventoryLedger.vue
source_sha256: 9d321142aea27e822eb48691a9fe6bd5c2058a6bebfdd201d408faae43ef19d7
context_sha256: e8de803e7fb88d86752cb0e82137f361bfef45f4beba53b97896f80ebdd3d712
generated_at: 2026-12-19T11:26:42.828190+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/inventory/views/InventoryLedger.vue

## Purpose
Admin-side inventory page that puts the stock board and the movement ledger on one screen, with the receipt and adjustment forms above them when the user is allowed to record movements. Keeping them together is deliberate: a write (e.g. receiving a delivery) shows up in the board's numbers and as a new ledger row at the same time. The page does no calculation of its own, because `available` is derived server-side.

## Key elements
- **Named script block**: a plain `<script>` exporting `name: 'InventoryLedgerPage'`. It gives the component a stable name for devtools and `<KeepAlive>`, because `<script setup>` can't declare one.
- **`movementLedger` ref**: a template ref to the `MovementLedger` instance, used to call its exposed `focusProduct`.
- **`session`**: from `useSessionStore()`. `session.can('create', 'StockMovement')` controls whether the forms render. The manager role, which can read stock, lacks this permission.
- **Template layout** (root `#inventory-page`):
  - A `TourButton` for the `stock-board` tour.
  - Two `StockMovementForm`s, `mode="receipt"` and `mode="adjust"`, in a two-column grid on `lg` screens (`data-tour="stock-forms"`). Both are shown only to users who can create stock movements.
  - `StockBoard` (`data-tour="stock-board"`).
  - `MovementLedger` (`data-tour="stock-ledger"`).

## Relationships
- **`StockBoard.vue`**: this page handles its `history` event, which carries a `productId`, by calling `movementLedger?.focusProduct(productId)`.
- **`MovementLedger.vue`**: rendered with `ref="movementLedger"`. The page depends on its exposed `focusProduct` method.
- **`StockMovementForm.vue`**: rendered twice, once per `mode` (`receipt` and `adjust`).
- **Shared store**: `StockBoard` and `MovementLedger` both read `useInventoryStore()` directly. A write therefore updates both children with no wiring in this page. The page's only own wiring is the `history` → `focusProduct` link.

## Notes
- The page passes no props or data to the children. Don't add state-syncing code here, because the shared store already does that.
- The `data-tour` attributes (`stock-forms`, `stock-board`, `stock-ledger`) are the anchors for the `stock-board` guided tour. Renaming them would likely break the tour.
- The forms are hidden with `v-if` on the permission check. Users without `create:StockMovement` still see the board and ledger.
