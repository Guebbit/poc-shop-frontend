---
source: src/kernel/use-badge-refresh.ts
generated_at: 2026-12-14T10:06:57.790288+00:00
model: claude-code:claude-sonnet-5-5
---

# src/kernel/use-badge-refresh.ts

## Purpose
A Vue composable that decides when a staff nav badge should re-read its count. It is written once and shared by every badge that has its own read. It re-reads on person-driven triggers (route change, tab visibility, viewer change, staff notice) and uses no timer.

## Key elements
- **`BADGE_FRESH_MS`** (`60_000`): how long one answer serves every normal read. Badges pass it as the read's `staleTime`.
- **`BadgeRefreshOptions`**: what a badge supplies.
  - `readerId: Ref<string | undefined>`: the signed-in person's id while they may see the badge, otherwise `undefined`.
  - `read(forced)`: performs one read. `forced` skips the freshness window.
  - `clear()`: forgets the count.
- **`useBadgeRefresh(options)`**: wires the triggers to the badge's read. Call it in `setup`, because it uses `useRoute`, `useInboxNotices` and `useAmbientError`.
- **`STAFF_NOTICE_MARKER`** (`'.staff.'`): a notice whose `code` contains this counts as a staff work notice, e.g. `notifications.staff.task-opened`. A person's own message does not.

## Triggers
| Trigger | Read |
|---|---|
| `readerId` changes to a value (also on setup, `immediate`) | forced |
| `readerId` becomes `undefined` | `clear()` |
| `route.path` changes | normal |
| Tab becomes visible (`visibilitychange`) | normal |
| Count of staff notices increases | forced |

## Relationships
- `src/infrastructure/utils/logger.ts` is a graph neighbor, but this file does not import it directly, and no interaction with it is visible in this file.
- Uses `useRoute` from `vue-router` to watch `route.path`.
- Uses `useInboxNotices` and `useAmbientError` (imported from other modules) for the bell's notices and for telling the person about a failed read.

## Notes
- `refresh` does nothing while `readerId` is `undefined`.
- A failed read keeps the last number. The person is told once through `onAmbientError`, and the `warned` flag resets on the next successful read.
- The `readerId` watcher uses `flush: 'post'`, so the read runs after the session's own per-person reset and lands on a clean store.
- Watching the id rather than a boolean flag re-reads when another account takes over the tab with no sign-out between.
- The `visibilitychange` listener is removed through `onScopeDispose`.
- `read` is not awaited and its result is ignored apart from success or failure handling.
