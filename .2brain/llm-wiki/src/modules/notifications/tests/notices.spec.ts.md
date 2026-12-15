---
source: src/modules/notifications/tests/notices.spec.ts
generated_at: 2026-12-14T11:42:19.526438+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/notifications/tests/notices.spec.ts

## Purpose
Vitest spec for the core's six notification codes (`coreNotices`), exercised through the registry's `NoticeContext`. It checks which dictionary entry each code reaches via `describe`, and which route, params or path it links to via `target`. A stub translator prints `key|name=value…`, so assertions check the entry reached rather than English wording. The module doc says "five notice codes", but the test and its list name six.

## Key elements
- `context`: a stub `NoticeContext` with `preferred: ['en']`. Its `translate` returns `key|name=value|…` in the order the values were given. `formatDate` appends `!` and `formatDay` appends `#`.
- `entryOf(notice)`: looks up `coreNotices[notice.code]` and throws if the code isn't declared.
- `opened({kind, category?})`: builds a stub `task-opened` row with `taskId: 't1'`.
- `dead(eventName)`: builds a stub `outbox-dead` row with `aggregateId: 'x1'`.
- `said(notice)`: shorthand for `entryOf(notice).describe(notice, context)`.
- Test groups:
  - **Declared codes:** `coreNotices` has exactly `outbox-dead`, `task-assigned`, `task-due-soon`, `task-opened`, `task-overdue` and `webhook-disabled`, all under `notifications.staff.`.
  - **Webhook disabled:** `describe` gives `…|ref=s1`. `target` gives route `WebhookTarget` with `{id: 's1'}`.
  - **Dead event:**
    - `describe` gives `event=…|ref=…`.
    - `target` resolves through routes registered with `registerEventTargets`. The route is chosen by event family (`user.updated` → `UserTarget`, and so on) and gets `{id: 'x1'}`.
    - `target` is expected to be `toBeUndefined` when no family is registered, when the family is mapped to `false` (`user.erased`, `product.deleted`), for unknown families, and for `constructor.x`.
    - A family registered in the test (`thing` → `ThingTarget`) is honoured, so there is no built-in table.
  - **Task notices:**
    - A contact task is described as `task-kind.contact · task-category.<category>`. A missing or unrecognised category becomes `task-category.none`.
    - A system kind such as `export_failed` shows only `task-kind.…` and ignores any category.
    - An unrecognised kind becomes `task-kind.unknown`.
    - `task-overdue`, `task-due-soon` and `task-assigned` are described like the opener (`what=task-kind…|ref=t2`) and target `TaskDetail`.
    - If `task-opened` has a `work` param such as `tasks?tab=open`, `target` returns `{ path: 'tasks?tab=open' }`, query kept. Otherwise it returns the `TaskDetail` route.

## Relationships
- `../notices`: provides `coreNotices`, the code-to-entry map under test.
- `../notice-registry`: provides the `NoticeContext` type that `context` implements. Each entry exposes `describe` and an optional `target`.
- `tests/support/stub.ts`: provides `asStub`, which casts partial objects to `Notification` rows.

## Notes
- The dead-event `beforeEach` calls `registerEventTargets` (imported from `@/kernel/record-routes.ts`) to set up the family-to-route map. Some tests then call `registerEventTargets({})` or `registerEventTargets({ thing: … })`, which replaces the registration. The next test's `beforeEach` restores the baseline.
- The `beforeEach` registration is commented as standing in for what owning modules declare. Those modules' own specs cover their declarations.
- The `constructor.x` case guards against the lookup falling through to inherited object properties.
