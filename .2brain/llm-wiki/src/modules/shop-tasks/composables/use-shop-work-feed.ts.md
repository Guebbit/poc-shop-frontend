---
source: src/modules/shop-tasks/composables/use-shop-work-feed.ts
generated_at: 2026-12-14T12:40:45.825050+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/shop-tasks/composables/use-shop-work-feed.ts

## Purpose
Feeds the kernel's work counts (the badge numbers) for the lifetime of the shell. If the current viewer may open any of the counted screens, the summary is loaded on the shared refresh triggers. Otherwise nothing is fetched and no request is made.

## Key elements
- `useShopWorkFeed(): void`: the module's only export. Call it once, from the component this module puts in the app bar.
  - It builds a computed `readerId`. This is `session.viewer?.id` if the session passes at least one of these checks, and `undefined` otherwise:
    - `can('display', 'Order')`
    - `can('display', 'Payment')`
    - `can('read', 'Return')`
    - `can('read', 'StockLevel')`
  - It passes `readerId` to `useBadgeRefresh` along with two callbacks:
    - `read: (forced) => store.loadSummary(forced)`
    - `clear: clearWorkCounts`

## Relationships
- `src/kernel/work-counts.ts`: provides `clearWorkCounts`, which is used as the `clear` callback.
- `src/modules/shop-tasks/store.ts`: `useShopTasksStore().loadSummary(forced)` does the actual read.
- `src/modules/shop-tasks/components/ShopWorkFeed.vue`: the app-bar component this module provides. Per the doc comment, it is where the composable is meant to be called.
- `src/modules/shop-tasks/index.ts` and `src/modules/shop-tasks/tests/work-feed.spec.ts` are graph neighbors. The file's content shows no direct interaction with either.

## Notes
- The permission checks mirror the gates on the five screens' routes (per the inline comment). Holding none of them means there is no badge to feed.
- `readerId` is reactive. What `useBadgeRefresh` (imported from `@/kernel/use-badge-refresh.ts`) does when it changes is not visible in this file. The `clear` callback is presumably for when there is no reader, but that is inferred.
- The permission checks and viewer id come from `useSessionStore` (imported from `@/infrastructure/session.ts`).
