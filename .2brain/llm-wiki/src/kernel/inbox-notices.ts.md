---
source: src/kernel/inbox-notices.ts
source_sha256: 2f39465dd0f897ee46f4a9d59cdf8873a48c474ac21b0d693ba301e9f9705d0e
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T10:05:33.796306+00:00
model: claude-code:claude-sonnet-5-5
---

# src/kernel/inbox-notices.ts

## Purpose
Exposes a small, read-only view of the notification inbox for code that must not import the module that fills it. The inbox module stores each server row in a persistent toolkit message's `meta`, stamped `source: 'inbox'`. This file reads that stamp, plus the row's `code` and `readAt`, so a counter (e.g. the bell) can follow the inbox without depending on the module that populates it.

## Key elements
- **`InboxNotice`** (interface): the minimal shape a reader needs from a row.
  - `code: string`: the row's code, e.g. `notifications.staff.task-opened`.
  - `readAt?: string | undefined`: when the owner opened the bell past the row. Absent while unread.
- **`useInboxNotices()`**: composable returning a `ComputedRef<InboxNotice[]>`. It reads `persistentMessages` from the toolkit's `useNotificationsStore()` (via `storeToRefs`) and keeps only messages whose `meta.source === 'inbox'`, mapping each to `meta.notification`. The list is reactive, newest first, and empty when the inbox holds nothing.

## Relationships
No graph neighbors. Its only dependencies are external: `vue` (`computed`), `pinia` (`storeToRefs`), and `useNotificationsStore` from `@guebbit/vue-toolkit`. By design it does not import the inbox-filling module.

## Notes
- The `source: 'inbox'` stamp is the only check. `meta.notification` is cast to `InboxNotice` without validation, on the assumption that the stamp proves the inbox store wrote it as a row.
- The "newest first" ordering is documented but not enforced here. It reflects the order of `persistentMessages` in the toolkit store.
