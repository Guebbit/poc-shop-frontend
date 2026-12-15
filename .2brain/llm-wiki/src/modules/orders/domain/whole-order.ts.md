---
source: src/modules/orders/domain/whole-order.ts
source_sha256: 42f0c10d345199e04254e66cbf3f529ae8eff4f80defa4dcf73ba1a9f9f8a3d3
context_sha256: 5e0ab2a678b0b50f6f6c8b77a140e195bf1cd5d62b1e69fd774436301a67fe75
generated_at: 2026-12-14T11:53:52.765538+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/orders/domain/whole-order.ts

## Purpose
Provides a type guard that tells a full `Order` apart from an `OrderListItem`. The store caches both kinds of record under the same id, so a page that needs order detail uses this check to find out which one it holds.

## Key elements
- `isWholeOrder(record)`: a type predicate (`record is Order`) over `Order | OrderListItem`. It returns `true` when the record has an `items` property, which marks a whole order. A list row is only a preview and lacks `items`. Detail-only parts of a page wait for this to be `true`.

## Relationships
- Imports the `Order` and `OrderListItem` types from `@types`.
- `src/modules/orders/domain/index.ts` is a graph neighbor, so it is probably re-exported there. The file content doesn't show this.
- `src/modules/orders/composables/use-order-hero.ts`, `src/modules/orders/views/OrderEdit.vue` and `src/modules/orders/views/OrderTarget.vue` are listed as dependency-graph neighbors. They presumably use the guard to decide whether the cached record is detailed enough. The file content doesn't confirm how each one uses it.

## Notes
- The check is structural: it tests whether the `items` key exists (`'items' in record`) and doesn't validate its contents. A record whose `items` property is present but empty or `undefined` still counts as a whole order.
- The guard relies on `OrderListItem` never carrying an `items` key.
