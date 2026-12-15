---
source: src/modules/notifications/components/NotificationsBell.vue
source_sha256: 03da915fd5b151ea66cbf51db17baad428b0e7f89865d3652a086b630dd50f36
context_sha256: c7543bb7ba039c19f65fb9d86e0cc948350751a020abfc697ed45d6ebafd8b4f
generated_at: 2026-12-14T11:39:58.992612+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/notifications/components/NotificationsBell.vue

## Purpose
The app bar's notification bell, contributed to the shell's `app-bar` slot by the notifications module's manifest. It shows an unread badge. Opening the panel marks everything read on the server and lists notices newest first, each with a delete button, plus "Clear all". It renders nothing for a guest. It also starts the inbox lifecycle, because it stays mounted for as long as the shell does.

## Key elements
- **`mayRead`** (from `useInboxLifecycle()`): gates the whole `v-menu` with `v-if`. The composable also fetches the inbox and opens the live stream while a permitted user is signed in.
- **`inbox`, `items`, `unreadCount`, `hasWork`**: the Pinia inbox store and its reactive state, taken through `storeToRefs`.
- **`open` / `onToggle(isOpen)`**: on open, it snapshots the unread ids into `freshIds` and resets `chosenTab` to `mine`. It then calls `inbox.markAllRead()` without awaiting it.
- **`freshIds`**: the ids that were unread when the panel opened. It drives the "unread" chip on each row, which would otherwise vanish once everything is marked read.
- **`chosenTab` / `tab`**: `tab` is the tab in force and is always `mine` when `hasWork` is false.
- **`TAB_AUDIENCE`**: maps `mine` to `own` and `work` to `staff`.
- **`shownItems`**: all items when there are no work notices, otherwise the items for the current tab's audience.
- **`workCount`**: the staff notices that are unread or were fresh at open. It feeds the Work tab's chip and its `aria-label`.
- **`clearAll()`**: calls `inbox.dismissAll(audience)` for the current tab when the panel is split, or with `undefined` for the whole inbox.
- **`targetLink`** (from `useNotificationLink()`): turns an item's `target` into a router location. When there is none, the text renders as plain text. When there is one, the text is a `router-link`.
- **`bellLabel`**: the accessible name of the bell, which includes the unread count.
- **`focusPanel`**: on `@after-enter`, it moves focus to the card unless focus is already inside it.
- **`TITLE_ID`**: the heading id that the dialog's `aria-labelledby` points to.

## Relationships
- `src/modules/notifications/composables/use-inbox-lifecycle.ts`: supplies `mayRead` and starts the inbox fetch and live stream.
- `src/modules/notifications/composables/use-notification-link.ts`: supplies the resolver that turns each notice's `target` into a link.
- `src/modules/notifications/store.ts`: `useNotificationsInboxStore` provides `items`, `unreadCount`, `hasWork`, `markAllRead` and `dismissAll`. The part of the file I could see also uses it for deletion, though the delete handler is cut off.
- `src/modules/notifications/index.ts`: the module manifest that contributes this component to the shell's `app-bar` slot.
- `src/modules/notifications/tests/notifications-bell.spec.ts` and `src/modules/notifications/tests/late-registration.spec.ts`: test files tied to this component. The `data-test` attributes in the template are the likely hooks they use.

## Notes
- The panel is a `role="dialog"` card with `tabindex="-1"`, not a menu, because it holds buttons and reading text. `close-on-content-click` is off so its buttons don't close it.
- Tabs and the tabpanel role appear only when `hasWork` is true (staff). Otherwise the list is unsplit.
- The badge shows the total unread count. The Work tab has its own separate count.
- `item.type` is used as a Vuetify theme colour name for the `bg-<type>` swatch class.
- The panel always opens on the "Mine" tab.
