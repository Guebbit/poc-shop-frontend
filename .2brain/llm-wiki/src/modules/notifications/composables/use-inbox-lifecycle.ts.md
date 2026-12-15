---
source: src/modules/notifications/composables/use-inbox-lifecycle.ts
source_sha256: 345f1d33d52ac71abdef83e69268692ceca3c07adf2654eb7c86d299b62fe30c
context_sha256: bd7df8c00a8bdac70c3e97d24b28f8103468918ac514ebd5adfb4a311024f986
generated_at: 2026-12-14T11:40:14.424290+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/notifications/composables/use-inbox-lifecycle.ts

## Purpose
Keeps the notifications inbox in step with the signed-in person. While a signed-in session exists, it fetches the inbox and holds the live SSE stream open. When that person leaves or changes, it closes the stream and empties the inbox, so the next person never sees someone else's notifications. It also re-translates all notifications when the UI language changes.

## Key elements
- **`useInboxLifecycle()`**: the only export. Call it once from a component that lives as long as the app shell. It returns a `ComputedRef<boolean>` saying whether the session may read notifications. This is `session.isAuth`, and no permission is checked.
- **`NOTIFICATION_EVENT_NAMES`**: the values of the generated `NOTIFICATIONS_CHANNELS` constant. These are the events `GET /notifications/stream` sends.
- **`streamUrl()`**: builds `${instance.defaults.baseURL}/notifications/stream` from the REST client's base URL.
- **`handlers`**: maps each stream event to an inbox store action:
  - `notifications.created` → `receiveCreated`
  - `notifications.deleted` → `receiveDeleted`
  - `notifications.read` → `receiveRead`
- **`refresh()`**: fires `inbox.sync()` without awaiting it. The store reports its own failures.
- **`start()`**: calls `refresh()`, then opens the stream with `createSseClient`. `onOpen` calls `refresh` again, and `onEvent` dispatches to `handlers`.
- **`closeStream()`**: closes the current stream, if any, and clears the reference.
- **Watchers**:
  - The first watches the signed-in person's id, or `undefined` when `mayRead` is false. On every change it closes the stream and calls `inbox.reset()`. If there is an id, it calls `start()`. It runs `immediate`, so an already-restored session is handled.
  - The second watches `i18n.global.locale.value` and calls `inbox.retranslate`.
- `onScopeDispose(closeStream)` closes the stream when the owning scope is disposed.

## Relationships
- **`src/modules/notifications/store.ts`**: uses `useNotificationsInboxStore` for `sync`, `reset`, `retranslate`, `receiveCreated`, `receiveDeleted` and `receiveRead`.
- Outside the listed graph neighbors, it also imports the session store, the SSE client factory, the REST client, `i18n` and the generated `@types` channel names and `SseEventPayload` type.
- The neighbors `src/modules/notifications/components/NotificationsBell.vue` and `src/modules/notifications/index.ts` are not referenced in this file's content.
- `src/modules/notifications/tests/use-inbox-lifecycle.spec.ts` sits next to it in the dependency graph, and presumably tests this composable.

## Notes
- The stream only carries events written while it is open. Every open or reopen is followed by a fresh `sync()`, because frames written while it was down are never replayed.
- Switching straight from one account to another restarts the inbox, because the watcher is keyed on the person's id rather than on a signed-in flag.
- The stream URL derives from the REST base URL, which honours the runtime `API_URL` override. The observability stream's `API_SSE` override does not apply.
- The `onEvent` handler casts `handlers[name]`, because TypeScript can't correlate the generic name and payload pair.
- Further background is in `docs/modules/notifications.md`.
