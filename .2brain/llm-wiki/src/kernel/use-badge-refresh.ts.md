---
source: src/kernel/use-badge-refresh.ts
source_sha256: ea1612af7357a8a250d75c4ede6960d01a5f26ef4efbde224ff91fddf4a76203
context_sha256: 2432c1cab85807e82accd10ae11676fa13e38353152032c575375c1b001dd3e6
generated_at: 2026-12-19T11:06:55.793808+00:00
model: claude-code:claude-sonnet-5-5
---

# src/kernel/use-badge-refresh.ts

## Purpose
A Vue composable that decides when a staff nav badge should re-read its count. It is written once and shared by every badge that has its own read. It re-reads on route changes, tab visibility, viewer changes and staff notices, and it clears the count when the reader is gone. There is no timer. The triggers are all the person moving around the app.

## Key elements
- `BADGE_FRESH_MS` (60,000 ms): how long one answer serves every normal read. Badges pass it as the read's `staleTime`.
- `BadgeRefreshOptions`: what a badge supplies.
  - `readerId: Ref<string | undefined>` is the signed-in person's id while they may see the badge, and `undefined` otherwise.
  - `read(forced)` performs one read of the count. `forced` skips the read's freshness window.
  - `clear()` forgets the count.
- `useBadgeRefresh({ readerId, read, clear })`: wires the triggers. It must be called in `setup`, because it reads the route and the bell. It returns nothing.
  - **Reader id changes:** `clear()` when the id becomes `undefined`, otherwise a forced read. This also runs immediately on setup.
  - **Route path changes:** a normal read.
  - **Staff notice count increases:** a forced read. A notice counts as staff when its code contains `.staff.`, for example `notifications.staff.task-opened`.
  - **`visibilitychange`:** a normal read when the document becomes visible.
- Internal `refresh(forced)`: does nothing when `readerId` is `undefined`. It calls `read` and handles failures.

## Relationships
- `src/infrastructure/utils/logger.ts` is listed as a graph neighbor. This file does not import it or call it directly, so there is no direct interaction visible in this file.

## Notes
- **Failure handling:** a failed read keeps the last number. The person is told once per outage through an ambient error callback. The `warned` flag resets after the next successful read. The promise is not returned, so callers cannot await or catch it.
- **Watching the id:** `readerId` is watched as an id rather than a flag, so a different account taking over the tab with no sign-out between triggers a re-read.
- **Flush timing:** the `readerId` watcher uses `flush: 'post'` so the read runs after the session's own per-person reset and lands on a clean store.
- **Notice trigger:** it fires only when the staff notice count goes up. A person's own messages don't match the marker.
- **Cleanup:** the `visibilitychange` listener is removed through `onScopeDispose`.
