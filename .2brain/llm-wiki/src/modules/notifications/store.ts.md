---
source: src/modules/notifications/store.ts
generated_at: 2026-12-14T11:41:39.329536+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/notifications/store.ts

## Purpose
Pinia store (`useNotificationsInboxStore`) that fills the `@guebbit/vue-toolkit` message store from the server notifications inbox. It keeps no list of its own. Each server row becomes a persistent toolkit message with a caller-owned `id` and the row kept in `meta`. A language switch can then re-translate it, and a refetch updates it in place instead of duplicating it.

## Key elements
- **`useNotificationsInboxStore`**: the exported Pinia setup store (id `notifications-inbox`).
  - `items`: computed `InboxItem[]` for the panel, newest first. Each item has `id`, `text`, `type`, `createdAt`, `unread`, `audience` and `target`.
  - `unreadCount`: computed count of unread items, used for the bell badge.
  - `hasWork`: computed flag that is true if any item has `audience === 'staff'`. It decides whether the panel splits into two tabs.
  - `project(notification, announce)`: calls `addMessage` to add a row or update it in place. A fresh arrival (`announce`) shows as an 8 s toast. A row first seen during a refetch is hidden at once, so it lives only in the bell. An update keeps the toast's current shown/hidden state.
  - `report(error)`: shows a write error as a danger toast through `notifyErrorMessages`.
  - `applyRead(rows, guard)`: reconciles one `GET /notifications` answer with the toolkit store. It adds new rows quietly, updates known ones and silently removes rows the server no longer has. Changes made while the read was in flight win over the answer.
  - `sync()`: reads the whole inbox and makes the toolkit store match it. It runs at login, on reload and whenever the live stream (re)opens. Failures are reported as a toast. It takes a ticket from `createRequestTickets`, so stale or superseded reads land nowhere. The rest of its body is not shown in the source I was given.
- **Module helpers (not exported):**
  - `notificationOf`: recovers the server row from a message's `meta`, only if `meta.source === 'inbox'`.
  - `sentenceOf`: builds the text from the owning module's `noticeOf(code).describe(...)`, falling back to the `notifications.unknown` key.
  - `targetOf`: gets the route target from the same notice entry.
  - `preferredLocales`: the current locale first, then the fallback locale.
  - `deleteOnServer`: `DELETE` by id, treating a 404 as success.
  - `TOAST_TYPE`: maps severity to toolkit toast type. `info` becomes `PRIMARY`.
  - `TOAST_MS` (8000) and `NO_AUTO_HIDE` (-1).
  - `ReadGuard`: tracks `pushed`, `deleted`, `deletedAll` and `readAt` while a read is in flight.
  - `InboxMeta`: the shape stored in `meta`.

## Relationships
- **`src/i18n/index.ts`**: `i18n` is used for locale and fallback locale, and `translate` is used for texts.
- **`src/infrastructure/utils/formatters.ts`**: `formatDate` and `formatDay` are passed to each notice's `describe` as formatting helpers.
- **`src/infrastructure/utils/logger.ts`**: listed as a graph neighbor, but the visible portion of the file does not use it.
- **`src/modules/notifications/types.ts`**: provides `InboxItem`, the panel row shape.
- **`src/modules/notifications/notice-registry.ts`**: `noticeOf` supplies the per-code text (`describe`) and link target (`target`). The store words no codes itself.
- **`NotificationsBell.vue`, `use-inbox-lifecycle.ts`, `index.ts`**: neighbors on the consuming side. The bell panel reads `items`, `unreadCount` and `hasWork`.
- **`tests/notifications-bell.spec.ts`, `tests/store.spec.ts`, `tests/use-inbox-lifecycle.spec.ts`**: specs for the store and its consumers.

## Notes
- The toolkit's three removal verbs map onto the inbox as follows:
  - `dismissMessage`: the owner deletes a row. Its `onDismiss` issues the `DELETE`, rolled back on failure.
  - `removeMessage`: the app drops a row the server no longer has. It is silent and sends nothing to the server.
  - `hideMessage`: a toast closing. The notification stays in the bell.
- Only messages stamped `meta.source === 'inbox'` count as notifications, so other features' persistent messages are ignored.
- `ReadGuard` exists so a `GET` that was answered just before a stream push, delete, delete-all or mark-all-read cannot undo that change when it lands.
- The data flow is drawn in `docs/modules/notifications.md`.
