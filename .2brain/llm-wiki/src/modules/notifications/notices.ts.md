---
source: src/modules/notifications/notices.ts
source_sha256: 1af0218de29bc79d69427c1591f4cb02291a962d84b02b658e653ad657128b52
context_sha256: 727039fae13b5847f3084c358597b1cefbb22571a25d558420d56946e7d414dd
generated_at: 2026-12-14T11:41:06.516988+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/notifications/notices.ts

## Purpose
Defines the notification codes the core owns as `AppNotice` entries. Each entry says how a code reads (its text) and which screen it links to. The notifications module's `setup` registers them. Nothing outside this file knows these codes' wording or routes.

## Key elements
- `coreNotices` (exported): `Record<string, AppNotice<Notification>>` holding the core's six codes:
  - `notifications.staff.task-opened`, `task-overdue`, `task-due-soon` and `task-assigned` all share one entry, `taskNotice`.
  - `notifications.staff.webhook-disabled`: text uses a short ref of `subscriptionId`. It links to route `WebhookTarget` with `{ id: subscriptionId }`.
  - `notifications.staff.outbox-dead`: text uses `eventName` and a short ref of `aggregateId`. It links via `outboxDeadTarget`.
- `taskNotice`: pairs `describeTask` with `taskTarget`.
- `describeTask`: translates the code with `what` and `ref` params.
  - `what` is the task kind text (`task-kind.<kind>`, or `task-kind.unknown` for an unrecognised kind).
  - For `TaskKind.contact` tasks, `what` also carries the category text (`task-category.<category>`, or `none`), joined as `kind · category`.
  - `ref` is `shortRef(taskId)`.
- `taskTarget`: returns `{ path: work }` when the params carry a `work` value. Otherwise it returns the `TaskDetail` route with `{ id: taskId }`.
- `outboxDeadTarget`: looks up the route with `eventTargetRouteOf(eventName)`. It returns `{ route, params: { id } }`, or `undefined` if no enabled module declares one.
- `isOneOf`: guards a server string against a closed set of known values.
- `Of<TCode>`: type helper that narrows `Notification` to one code's variant, so `params` are typed per code.

## Relationships
- `notice-registry.ts`: supplies the types `AppNotice`, `NoticeContext` and `NoticeTarget` that every entry here conforms to.
- `module.ts`: its `setup` registers `coreNotices`.
- `index.ts` and `src/modules/notifications/tests/notices.spec.ts` are graph neighbors of this file.
- It also imports `TaskKind` and `TaskCategory` from `@/modules/tasks`, `eventTargetRouteOf`, `shortRef`, and the `Notification` contract type from `@types`.

## Notes
- Unknown kinds or categories fall back to `task-kind.unknown` and `task-category.none`, because a newer backend may send values this client has no word for.
- Only the opener, due-soon and overdue notices can carry `work`. The assigned notice never does, and `taskTarget` checks with `'work' in params`.
- An event with no declared route gets no link at all, by design: a link to a guess is worse than none.
- The `coreNotices` doc comment says six codes, but the table has six keys that share five distinct entries (the four task codes share one).
