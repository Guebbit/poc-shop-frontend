---
source: src/modules/shop-tasks/store.ts
source_sha256: 79cd94ec87b021a113b2bf34a1e0b5af19c9f5e906cf93e046e783aa69277606
context_sha256: 401c35fe3d5cbb700f1ac22a7d14d5e331823c1eb7cad63e0f8e448b8981063b
generated_at: 2026-12-19T11:43:00.399870+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/shop-tasks/store.ts

## Purpose
Pinia store for the shop-tasks module. It performs the single read behind the staff nav badges. It publishes the result to the kernel's work counts (`@/kernel/work-counts`), where the screens' manifests read it, and keeps no copy of its own.

## Key elements
- `useShopTasksStore`: Pinia store with id `'shop-tasks'`. It is built with the setup-store syntax and exposes only `loadSummary`.
- `loadSummary(forced = false)`: Fetches the shop work summary through `getShopWorkSummary(asPassive())`. It then calls `setWorkCounts({ ...counts })` if a result came back.
  - `forced` skips the freshness window. It is meant for when the work or the viewer just changed.
  - The cache key is `['work-summary', viewer id or 'guest']`, so each viewer gets their own cached read.
  - `staleTime` is `BADGE_FRESH_MS`, imported from `src/kernel/use-badge-refresh.ts`.
- `fetchAny`: Taken from the toolkit's `useStructureRestApi` (resource key `'shop-tasks'`, shared `queryClient`). It is the only part of that slice the store uses, because the summary is not a record.

## Relationships
- `src/modules/shop-tasks/composables/use-shop-work-feed.ts` and `src/modules/shop-tasks/index.ts` are the graph neighbors of this file. Neither is shown here, so their exact use of the store is not visible in this file.
- Reads the viewer id from `useSessionStore` to build the cache key.
- Calls `getShopWorkSummary` from `@api` and types the result as `ShopWorkSummary` from `@types`.
- Publishes the counts through `setWorkCounts`.

## Notes
- The request is passive: the app makes it, not the person. It must not keep a staff session from idling out.
- The counts are spread (`{ ...counts }`) before publishing. The kernel keeps a plain count per key, and an interface type does not guarantee that.
- The viewer id is read on each call to `loadSummary`, and `'guest'` is used when there is no viewer.
