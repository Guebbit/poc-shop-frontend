---
source: src/modules/shop-tasks/store.ts
generated_at: 2026-12-14T12:41:55.018946+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/shop-tasks/store.ts

## Purpose
Pinia store for the shop-tasks module. It performs the single read behind the staff nav badges and publishes the result into the kernel's work counts (`@/kernel/work-counts`), where the screens' manifests read it. The store keeps no copy of the counts itself.

## Key elements
- `useShopTasksStore` — Pinia store (id `'shop-tasks'`, setup style). Its only export is `loadSummary`.
- `loadSummary(forced = false)` — calls `getShopWorkSummary(asPassive())` through the toolkit's `fetchAny`, then calls `setWorkCounts({ ...counts })` if a result came back. It returns a `Promise<void>` that resolves once the counts are published.
  - Cache key: `['work-summary', <viewer id or 'guest'>]`, with the viewer id taken from `useSessionStore().viewer?.id`.
  - `staleTime` is `BADGE_FRESH_MS`.
  - `forced` skips the freshness window. It is meant for when the work or the viewer just changed.
- `useStructureRestApi` is configured with `resourceKey: 'shop-tasks'` and the shared `queryClient`. Only `fetchAny` is used, because the summary is not a record.

## Relationships
- `src/modules/shop-tasks/composables/use-shop-work-feed.ts` and `src/modules/shop-tasks/index.ts` are the module's graph neighbors. Neither is shown in this file, so their exact use of the store is not visible here.
- Outside the module, the file imports `@/kernel/work-counts` (receives the counts via `setWorkCounts`), `@api` (`getShopWorkSummary`) and `@types` (`ShopWorkSummary`).

## Notes
- The request is passive on purpose (`asPassive()`). The app is asking, not the person, so it must not keep a staff session from idling out.
- The counts are spread into a plain object before `setWorkCounts`, because the kernel keeps a plain count per key and an interface type does not promise that shape.
- The cache key includes the viewer id, with `'guest'` as the fallback. Cached summaries are therefore kept separate for each viewer.
- `BADGE_FRESH_MS` (from `@/kernel/use-badge-refresh.ts`), the session store, the shared `queryClient` and `asPassive` are imported helpers that supply the freshness window, viewer id, cache client and passive marking.
