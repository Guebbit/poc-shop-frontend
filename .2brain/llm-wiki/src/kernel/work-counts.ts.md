---
source: src/kernel/work-counts.ts
source_sha256: ede070e53e102521cf1933f4e1a6caf264e59ffa76a11081852099a3486bbdf4
context_sha256: d5ad0e7869bfe4685dd9080842ee00f3b304578244656ae0fb1d9f3e90b964bd
generated_at: 2026-12-14T10:07:02.269595+00:00
model: claude-code:claude-sonnet-5-5
---

# src/kernel/work-counts.ts

## Purpose
Holds the open-work counts shown on the staff nav badges in a module-level reactive store. Screens that wear a badge can read their count without importing the module that fills it. There is one writer (`shop-tasks`, from `GET /shop-tasks/summary`) and many readers (the manifests of the modules that own the screens).

## Key elements
- `WorkCounts`: a readonly record of screen key to `number | undefined`. A key the caller may not open is absent.
- `useWorkCount(key)`: returns a `ComputedRef<number | undefined>` for one screen's count. It is `undefined` while nothing has been read, or when the caller may not open that screen.
- `setWorkCounts(next)`: replaces all counts with the latest server summary.
- `clearWorkCounts()`: resets the counts to `{}`, for when the person who read them is gone.

## Relationships
- `src/modules/shop-tasks/composables/use-shop-work-feed.ts` is a neighbor in the dependency graph. The file's own docs name `shop-tasks` as the single writer, which fills the store from its summary endpoint. This file does not import that module.
- Readers are the manifests of other modules that own badged screens. They call `useWorkCount`.

## Notes
- The state is a single module-level `ref`, shared by all readers and the writer.
- Keys are whatever the writer's summary names (e.g. `salesOrders`). The kernel defines no module-specific keys.
- `setWorkCounts` replaces the whole object. It does not merge.
