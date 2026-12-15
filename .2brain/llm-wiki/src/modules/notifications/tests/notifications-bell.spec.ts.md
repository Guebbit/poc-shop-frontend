---
source: src/modules/notifications/tests/notifications-bell.spec.ts
source_sha256: bce9c6ee6b8484555374b1c586a068d6b0333c2248c9d656fcc25fde7c9f07e6
context_sha256: 2b94ab539291d74e4ee05440a6f3c1c27b0bfcf5d194c1f81587624b4e0ff6ff
generated_at: 2026-12-14T11:42:37.498695+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/notifications/tests/notifications-bell.spec.ts

## Purpose
Vitest component spec for the app bar's notifications bell, tested from the user's point of view. It checks that the bell is absent for guests, is named by its unread count, and opens a panel that lists, deletes, clears and marks notifications read. It mounts the real `NotificationsBell` against the real inbox store, with the HTTP transport and the SSE stream mocked. The component is attached to `document.body` because Vuetify teleports the panel there and axe only audits a real layout tree.

## Key elements
- **`wireModulesIntoCore()` / `wireNotices` (in `beforeAll`)**: register the module and notice wiring that the app normally provides.
- **`vi.mock('@/infrastructure/create-sse-client')`**: replaces the stream client with a stub whose `close` is a mock.
- **`vi.mock('@/infrastructure/http')`**: replaces `orvalMutator`. It returns `parseOrvalFixture(method, url, ...)`. For `GET` it supplies `{ items: inboxOnServer }`.
- **`inboxOnServer`**: per-test list of server notifications, reset to `[]` in `beforeEach`.
- **`row(id, overrides)`**: builds an `notifications.staff.outbox-dead` notification whose text includes `event.<id>`.
- **`signIn()`**: calls `signInForTest()` and sets a `customer` viewer on the session store.
- **`router`**: memory-history router with a `WebhookTarget` route (`/:locale/webhooks/subscriptions/:id`, meta `access: 'auth'`, `can: ['read', 'WebhookSubscription']`), standing in for the route the `webhooks` module would register.
- **`mountBell` / `openPanel` / `panel()` / `requests()`**: helpers. They mount with the vuetify, i18n and router plugins, click the bell, find the teleported panel, and list the transport calls as `METHOD url`.
- **`holdNotice` / `openWorkTab`**: a `webhook-disabled` staff notice, and a helper that switches to the Work tab.
- **Test groups**:
  - Guest: renders nothing.
  - Signed-in: `aria-label` is "Notifications" or "Notifications: N unread", the badge shows the count, and `aria-haspopup="dialog"` is set.
  - Opening the panel: posts `POST /notifications/read-all` and clears the badge, but only when something is unread. It still marks new rows with `notification-new`, orders rows newest first, and shows an empty state with no Clear all.
  - Inside the panel: delete buttons are named after their message. It covers single delete, `DELETE /notifications` for clear all, and focus moving into the panel.
  - An axe audit of the open panel.
  - Same-code notices about different records, which should read as different links and have different delete-button names. This group is cut off in the visible source.

## Relationships
- Mounts `src/modules/notifications/components/NotificationsBell.vue` and reads state from `src/modules/notifications/store.ts` (`useNotificationsInboxStore`).
- Mocks `src/infrastructure/http/index.ts` (`orvalMutator`).
- Uses the shared helpers `axe.ts` (`axeViolations`), `expect-warning.ts`, `fake-session.ts` (`signInForTest`), `orval-fixture-schema.ts` (`parseOrvalFixture`), `wire-modules.ts` and `wire-notices.ts`, all under `tests/support/unit/`.
- `src/modules/shop-tasks/tests/notices.spec.ts` is a graph neighbor. Nothing in the visible source shows a direct interaction.

## Notes
- `beforeEach` resets Pinia and mocks and loads the `en` locale. `afterEach` unmounts and empties `document.body`.
- jsdom never plays transitions, so the focus test emits `after-enter` on `VMenu` by hand. It first declares the resulting Vue warning with `expectWarning('emitted event "after-enter"')`.
- Assertions use English strings, such as the full outbox-dead message text.
- Work notices need a CASL `tenantAbility` (`read WebhookSubscription`) and the Work tab to be visible and linked.
