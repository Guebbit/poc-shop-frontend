---
source: src/modules/webhooks/tests/webhook-deliveries-rows.spec.ts
source_sha256: 0f03ab6f672b27837b5e4d8dde129c7c76c29ef50c35b6ff82731a6fca697f59
context_sha256: 9134669c762f3d9a4ff2d3ce6cb238b9dc185e7b96dd2a48db81208d97e23d2e
generated_at: 2026-12-14T13:18:12.370021+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/webhooks/tests/webhook-deliveries-rows.spec.ts

## Purpose
Vitest spec for the row rendering of the webhook delivery log, which is the `WebhookDeliveriesFilters` component. It checks that rows expose stable `data-test` hooks (including the event type), that Replay and Refresh behave as expected, and that each row's record link depends on the viewer's abilities and on the registered event targets.

## Key elements
- **`router`**: a memory-history router with `Home`, `NoteTarget` (`/:locale?/notes/:id`, access `auth`, can `['read','Note']`) and `UserTarget` (`/:locale?/users/:id`, can `['read','User']`). Its doc comment says each route carries the access rule its module's route declares (the notes and users modules' `routes.ts`).
- **`signInWith(rules)`**: calls `signInForTest()`, sets a `manager` viewer on the session store, and sets tenant abilities to the given `['read', 'Note' | 'User']` rules.
- **`beforeEach`**: creates a fresh Pinia and registers event targets `{ note: 'NoteTarget', user: 'UserTarget', 'user.erased': false }`. It then signs in with read access to `Note` only.
- **`delivery(id, eventType)`**: builds a minimal `WebhookDelivery` with status `pending`, `actions: { replay: true }` and `eventId` set to `evt-<id>`.
- **`subjectOf(row)`**: mounts the component with a single row and returns the `[data-test=webhook-delivery-subject]` wrapper.
- **Row tests**:
  - Every row has `webhook-delivery-row` and shows its event type.
  - The `webhook-delivery-event-id` element shows the event id.
  - The Refresh button emits `refresh` and does not emit `search`.
  - Replay is offered on an `in_flight` row, and clicking it emits `replay` with `['d1']`.
  - Replay is hidden when `actions.replay` is `false`.
- **"the record link" tests**:
  - A `note.*` row with a `subjectId` links to `/notes/note-7`, and the event name shows inside the link.
  - There is no link when the viewer lacks read access, when the row has no subject, or when the viewer is refused the target page (`user.updated` without User access).
  - A viewer with User read access gets a link to `/users/user-3`.
  - There is no link for `user.erased` (target `false`) or when no event targets are registered.

## Relationships
- **`WebhookDeliveriesFilters.vue`**: the component under test. It is mounted with the props `deliveries`, `total`, `pages`, `loading`, `subscriptions` and `replayingIds`. The tests observe its `refresh`, `search` and `replay` emits.
- **`tests/support/unit/fake-session.ts`**: provides `signInForTest`, which `signInWith` uses before it customizes the session store.
- **`tests/support/unit/mounted-vm.ts`**: provides `nextRenderTick`, which is awaited after every mount.

## Notes
- Row status stays `pending` where no broker runs. The tests therefore assert on event type rather than status.
- Replay on an `in_flight` row is deliberately left enabled, because the server answers a busy lease with a 409.
- Whether a row has a link depends on both the registered event target for its family and the viewer's ability for the target route.
- Each test mounts the component with its props written out in full, instead of through a shared helper. Only the record-link tests use `subjectOf`.
