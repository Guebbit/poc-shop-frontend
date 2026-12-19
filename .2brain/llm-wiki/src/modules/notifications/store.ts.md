---
source: src/modules/notifications/store.ts
generated_at: 2026-12-19T11:30:31.352001+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/notifications/store.ts

## Purpose
A Pinia store that fills the `@guebbit/vue-toolkit` message store from the server inbox. The toolkit's `history` is the only place a notification lives. Each server row becomes an `addMessage` call with `persistent: true`, a caller-owned `id` and the row kept in `meta`. A language switch can then re-translate it, and a refetch updates it in place instead of duplicating it.

## Key elements
- `useNotificationsInboxStore` (`defineStore('notifications-inbox')`): the exported store. It keeps no list of its own. It translates between server rows and toolkit messages and performs the writes the bell makes.
- `items` (computed): the `InboxItem[]` the panel renders, newest first. Each item has `id`, `text`, `type`, `createdAt`, `unread`, `audience` and `target`.
- `unreadCount` (computed): the number of items whose `readAt` is undefined. This is the bell's badge.
- `hasWork` (computed): true when any item has audience `staff`. The panel uses it to split into two tabs.
- `inbox` (computed, internal): the toolkit's persistent messages that carry the inbox `source` stamp in `meta`, each paired with its server row.
- `project(notification, announce)`: adds or updates a message by id.
  - A fresh arrival (`announce`) shows as a toast for `TOAST_MS` (8000 ms).
  - Otherwise it uses `NO_AUTO_HIDE` (-1).
  - A row first seen during a refetch is hidden at once, so it appears only in the bell.
  - `onDismiss` calls the server `DELETE`.
- `applyRead(rows, guard)`: applies one `GET /notifications` answer. It removes known rows the server no longer has, unless a stream frame pushed them. It adds or updates the rest quietly.
- `sync()`: reads the whole inbox and makes the toolkit store match it. It takes a ticket from `createRequestTickets` and registers a `ReadGuard`. Failures are reported as a toast. The visible code ends partway through this function.
- `report(error)`: shows a write failure as a danger toast through `notifyErrorMessages`.
- `ReadGuard`: records what happened while a read was in flight, so a stale answer cannot undo it:
  - `pushed`: ids written by a stream frame.
  - `deleted`: ids deleted meanwhile.
  - `deletedAll`: the whole inbox was emptied.
  - `readAt`: the latest time the owner read the inbox, re-applied to returned rows.
- Module helpers:
  - `notificationOf` reads the row back from a message's `meta`.
  - `sentenceOf` builds the text.
  - `targetOf` builds the route target.
  - `preferredLocales` gives the current locale, then the fallback.
  - `deleteOnServer` treats a 404 as success.
  - `TOAST_TYPE` maps severity to `EToastType`, with `info` mapped to `PRIMARY`.

## Relationships
- `src/modules/notifications/notice-registry.ts`: `noticeOf(code)` supplies `describe` (the text) and `target` (the link) for each row. An unknown code falls back to the `notifications.unknown` dictionary key.
- `src/modules/notifications/types.ts`: supplies the `InboxItem` type.
- `src/i18n/index.ts`: `i18n` and `translate` provide the locales and text. The locales are read lazily when the text is computed.
- `src/infrastructure/utils/formatters.ts`: `formatDate` and `formatDay` are passed to each notice's `describe`.
- `@api`: `deleteNotificationById`, `dismissAllNotifications`, `listNotifications` and `readAllNotifications` are imported for the inbox reads and writes. `deleteNotificationById` is used in the visible code.
- `@types`: supplies the server shapes (`Notification` and the severity, audience and payload types).
- `src/modules/notifications/components/NotificationsBell.vue`, `src/modules/notifications/composables/use-inbox-lifecycle.ts` and `src/modules/notifications/index.ts` are the likely consumers, but their usage is not visible in the shown part of this file. The store's own doc says it holds the bell's writes and that `sync` runs at login, on reload and when the live stream (re)opens.
- The specs `src/modules/notifications/tests/store.spec.ts`, `src/modules/notifications/tests/notifications-bell.spec.ts` and `src/modules/notifications/tests/use-inbox-lifecycle.spec.ts` cover it.
- `src/infrastructure/utils/logger.ts` is a graph neighbor, but the visible code does not use it.

## Notes
- The toolkit verbs map onto the inbox as follows:
  - `dismissMessage` is the owner deleting a row. `onDismiss` issues the `DELETE`, and the doc says it is rolled back on failure.
  - `removeMessage` is a silent local drop of a row the server no longer has.
  - `hideMessage` closes a toast, and the notification stays in the bell.
- `INBOX_SOURCE` stamps `meta.source`, so persistent messages from other features are never treated as notifications.
- Read ordering: `readTickets` kills reads still in flight when the person changes. An answer that a fresher read has overtaken lands nowhere.
- The data flow is drawn in `docs/modules/notifications.md`.
