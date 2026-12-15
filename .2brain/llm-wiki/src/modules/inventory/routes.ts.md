---
source: src/modules/inventory/routes.ts
source_sha256: 2b2dd7ecee4627f7ba145c7149b53a9dec9566a36b2992edd658647cb18db6a2
context_sha256: 5671fa0979773a126d9403fdce6f8f696018be3c9be01c9b9202ed1e75d37f8c
generated_at: 2026-12-14T11:17:14.264022+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/inventory/routes.ts

## Purpose
Route table for the inventory domain. It declares two lazy-loaded pages, the stock ledger and the staff preorder board. Each view's bundle loads only when its page is navigated to.

## Key elements
- **Default export**: an array of `RouteRecordRaw` (`satisfies RouteRecordRaw[]`) with two routes:
  - `inventory` (name `InventoryLedger`): loads `src/modules/inventory/views/InventoryLedger.vue`. The meta is `access: 'auth'`, `can: ['read', 'StockLevel']`, `title: 'inventory-page.page-title'`.
  - `sales/preorders` (name `PreordersBoard`): loads `src/modules/inventory/views/PreordersBoard.vue`. The meta is `access: 'auth'`, `can: ['display', 'Order']`, `title: 'preorders-page.page-title'`.

## Relationships
- `src/modules/inventory/module.ts` is the inventory module's entry point. This file is a route table, so the module presumably registers it. The file's content doesn't show that wiring.
- `src/modules/inventory/tests/routes.spec.ts` is the spec for this route table.

## Notes
- Paths are relative (no leading `/`), so the routes are meant to be nested under a parent route that supplies the prefix.
- The preorder board uses the `display` action on `Order` deliberately. A comment in the file says `read:Order` would admit a customer, and the board lists other people's fulfillment orders. Only the staff action on orders opens it. Don't loosen this to `read`.
- The `meta` fields (`access`, `can`, `title`) are consumed elsewhere, such as in guards and page titles. This file only declares them. `title` values are i18n keys.
