---
source: src/modules/shop-tasks/composables/use-shop-work-feed.ts
source_sha256: 4fe744fad04d92966e5c2510ba21fcfe19fc572f302956575a09767d4724c900
context_sha256: 3be341a0b95a7dc76c34846048ca8281171a6f94bfcebaa9afb39400f04fd11c
generated_at: 2026-12-19T11:42:43.770756+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/shop-tasks/composables/use-shop-work-feed.ts

## Purpose
Keeps the kernel's work counts (the badge numbers) fed for the lifetime of the shell. If the current user may open any of the counted screens, the summary is read on the shared refresh triggers. Otherwise nothing is requested and nothing is shown.

## Key elements
- `useShopWorkFeed(): void` is the only export. Call it once, from the component this module puts in the app bar.
  - Builds a computed `readerId`. It is the session viewer's id if the user holds at least one of these permissions: `display Order`, `display Payment`, `read Return`, `read StockLevel`. Otherwise it is `undefined`.
  - Passes `readerId` to `useBadgeRefresh`, along with:
    - `read`: `(forced) => store.loadSummary(forced)`
    - `clear`: `clearWorkCounts`

## Relationships
- `src/kernel/work-counts.ts`: supplies `clearWorkCounts`, which is used as the `clear` callback.
- `src/modules/shop-tasks/store.ts`: `useShopTasksStore().loadSummary` does the actual summary read.
- `src/modules/shop-tasks/components/ShopWorkFeed.vue`, `src/modules/shop-tasks/index.ts` and `src/modules/shop-tasks/tests/work-feed.spec.ts` are listed as graph neighbors. This file does not import them. The "component this module puts in the app bar" in the doc comment is what calls this composable.

## Notes
- The permission checks mirror the gates on the five screens' routes (per the code comment). If those route permissions change, update this check too.
- The file uses `useSessionStore` for permission checks and the viewer, and `useBadgeRefresh` for the refresh and clear lifecycle. It does not show when refreshes fire or how `clear` is triggered. That logic lives in `useBadgeRefresh`.
