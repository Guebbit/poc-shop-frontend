---
source: src/modules/inventory/enums.ts
source_sha256: 1e590557970b1ecf49a256cb73d7ec830593f1c6c43fcf24442e4bfbb510c004
context_sha256: c809d3874a3c4c434da387c45eb1feef6e835352ab25c02977d69e3976287dce
generated_at: 2026-12-14T11:16:40.647105+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/inventory/enums.ts

## Purpose
Re-exports runtime enum constants from the generated API (`@api`) for the inventory module. `.vue` files may not import `@api` directly, so templates that branch on these enums get them through this file and the module barrel.

## Key elements
- `StockMovementReason` — re-exported from `@api`. It holds the inventory movement reasons and is used for the movement ledger's filter select.

## Relationships
- `src/modules/inventory/components/MovementLedger.vue` — the ledger's filter select uses the movement reasons that this file provides.
- `src/modules/inventory/index.ts` — the barrel publishes these enums. Siblings read them from `@/modules/inventory`.

## Notes
- The file contains no logic. It is a single `export { StockMovementReason } from '@api'`.
- Each enum is re-exported individually, so a new runtime enum for templates needs its own export line here.
