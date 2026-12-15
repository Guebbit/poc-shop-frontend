---
source: src/modules/inventory/views/InventoryLedger.vue
generated_at: 2026-12-14T11:22:03.751607+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/inventory/views/InventoryLedger.vue

## Purpose
Admin-side inventory page that puts the stock board and the movement ledger on one screen (no tabs). The point is that a write, such as receiving a delivery, shows up in both places at once. The board rises while the row explaining it appears in the ledger. The page does no arithmetic of its own, because `available` is derived server-side.

## Key elements
- **`export default { name: 'InventoryLedgerPage' }`**: a separate `<script>` block that gives the SFC a stable name for devtools and `<KeepAlive>`. `<script setup>` can't declare a name itself.
- **`movementLedger` ref**: a template ref to the `MovementLedger` instance. It lets the page call the ledger's exposed `focusProduct`.
- **`session`**: from `useSessionStore()`. It is used to check `session.can('create', 'StockMovement')`.
- **Template**: a root `#inventory-page` containing:
  - a `TourButton` for the `stock-board` tour;
  - a two-column grid with two `StockMovementForm`s (`mode="receipt"` and `mode="adjust"`), rendered only if the session can create `StockMovement`;
  - `StockBoard`;
  - `MovementLedger`.
  - The form grid and the board and ledger wrappers carry `data-tour` attributes (`stock-forms`, `stock-board`, `stock-ledger`).

## Relationships
- **`StockBoard`** (`../components/StockBoard.vue`): its `history` event passes a `productId`, and the page forwards it to `movementLedger?.focusProduct(productId)`. This is the only wiring the page owns.
- **`MovementLedger`** (`../components/MovementLedger.vue`): rendered with `ref="movementLedger"`, and its exposed `focusProduct` is called from the board's emit.
- **`StockMovementForm`** (`../components/StockMovementForm.vue`): rendered twice, in `receipt` and `adjust` modes, and only for sessions allowed to create stock movements.
- `StockBoard` and `MovementLedger` both read `useInventoryStore()` directly. A write is therefore reflected in both without any code in this page.

## Notes
- The forms are hidden for accounts without `create:StockMovement`. The comment names the manager role as one that can read stock but lacks this permission, so it sees the board and ledger only.
- The `data-tour` attributes are anchors for the `stock-board` guided tour.
