---
source: src/modules/notifications/tests/notices.spec.ts
generated_at: 2026-12-19T11:30:56.220014+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/notifications/tests/notices.spec.ts

## Purpose
Vitest spec for the core's six notification codes, exercised through the `coreNotices` registry. For each code it checks which dictionary entry `describe` reaches and which route and params `target` links to. It uses a stub translator that prints `key|name=value…`, so assertions check the entry reached, not the English wording.

## Key elements
- `context`: a `NoticeContext` with `preferred: ['en']`. Its `translate` prints the key and named values in the order given. `formatDate` appends `!` and `formatDay` appends `#`.
- `entryOf(notice)`: looks up `coreNotices[notice.code]` and throws if the code isn't declared.
- `opened({kind, category?})`: builds a stub `task-opened` row with `taskId: 't1'`, using `asStub<Notification>`.
- `dead(eventName)`: builds a stub `outbox-dead` row with `aggregateId: 'x1'`.
- `said(notice)`: calls `describe` on a row's entry with `context`.
- Test groups:
  - **Registry keys:** `coreNotices` has exactly the six `notifications.staff.*` codes: `outbox-dead`, `task-assigned`, `task-due-soon`, `task-opened`, `task-overdue` and `webhook-disabled`.
  - **Webhook disabled:** the text is `…|ref=s1`. The target is route `WebhookTarget` with `{id: 's1'}`.
  - **Dead event:**
    - The text is `event=<name>|ref=x1`.
    - The target route comes from the event-target declarations registered with `registerEventTargets` (`user.updated`→`UserTarget`, `order.paid`→`OrderTarget`, `product.updated`→`ProductTarget`).
    - The target is asserted with `toBeUndefined` when:
      - no families are registered, even a familiar one like `order.paid`;
      - the event is flagged `false` (`user.erased`, `product.deleted`);
      - the family is unknown (`unknown.thing`, `constructor.x`).
    - A family registered in the test (`thing`→`ThingTarget`) is honoured.
  - **Task notices:**
    - A contact task is described as `what=task-kind.contact · task-category.<category>`. A missing or unrecognised category becomes `task-category.none`.
    - A system task is described by its kind alone, and a category is ignored.
    - An unrecognised kind becomes `task-kind.unknown`.
    - `task-overdue`, `task-due-soon` and `task-assigned` use the same wording as the opener and target `TaskDetail` with `{id}`.
    - If `params.work` is set, `task-opened` targets `{path: work}` with the query kept. Otherwise it falls back to `TaskDetail`.

## Relationships
- `../notices`: provides `coreNotices`, the registry under test.
- `../notice-registry`: provides the `NoticeContext` type used to build the stub context.
- `tests/support/stub.ts`: provides `asStub`, which casts partial objects to `Notification` rows.

## Notes
- The `outbox-dead` describe block's `beforeEach` registers the event targets through `registerEventTargets`, imported from `@/kernel/record-routes.ts`. The tests assume the owning modules prove their own declarations in their own specs.
- Some tests call `registerEventTargets` again to replace the mapping. They rely on `beforeEach` to reset it for the next test.
- The comments and the test title say "six" codes, while the module header says "five".
