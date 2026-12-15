---
source: src/modules/inventory/components/AvailabilityWatcher.vue
source_sha256: 5495183f612b184940a821d1912d8faf4b7479a8cd84dd170f8750d6b9029920
context_sha256: f7f7bffc75199b4138f697cc76f4f5416c0d9d90160c929621176d5dd96d0fa1
generated_at: 2026-12-14T11:13:48.636520+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/inventory/components/AvailabilityWatcher.vue

## Purpose
A renderless Vue component that reads product availability so a host product view can display it. The `inventory` module's manifest contributes it to the `availability-watch` slot. `products` owns the views and can't import `inventory` without a cycle, and the availability read (`GET /products/{id}/availability`) belongs to inventory. The answer flows back through `availability.ts` in `products`.

## Key elements
- **Props** (via `defineProps`):
  - `productIds: readonly string[]`: the products on screen.
  - `staleTime: number`: how old an answer may be.
  - `withStockCount?: boolean`: whether a stock reader's shelf count is also wanted (the product page).
- **`useWatchAvailability(() => productIds, staleTime)`**: always runs. `productIds` is passed as a getter, but `staleTime` is read once.
- **`useStockCount(() => (withStockCount ? productIds : []))`**: fetches stock counts only when `withStockCount` is set. Otherwise it gets an empty list.
- **Template**: a hidden, `aria-hidden` empty `<span>`, so nothing is shown.

## Relationships
- `src/modules/inventory/composables/use-watch-availability.ts`: supplies the availability watching, called with the product IDs and `staleTime`.
- `src/modules/inventory/composables/use-stock-count.ts`: supplies the optional shelf-count reading, called with the product IDs or an empty list.
- `src/modules/inventory/index.ts` (inventory module): per the file's doc comment, the module manifest contributes this component to the `availability-watch` slot.
- `src/modules/inventory/tests/availability-watcher.spec.ts`: the spec for this component.

## Notes
- `staleTime` is not reactive. An ESLint disable (`vue/no-setup-props-reactivity-loss`) documents that it is fixed per host view: 0 on a product page, 30 s on a list. Changing it after setup has no effect.
- Only `productIds` and `withStockCount` are read lazily, inside getters, so changes to them are picked up.
