---
source: src/modules/webhooks/domain/event-options.ts
source_sha256: 0d5bb6cd8edf294c3c9aaa1a03b7e20a1548986d86e300dd1804da482f7d66a3
context_sha256: d71a8dcc7ad7caaf47aac9999ef6901ed01957daa9f83d875480d3c0ed9b1102
generated_at: 2026-12-14T13:13:10.219872+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/webhooks/domain/event-options.ts

## Purpose
Helpers that turn the server-provided webhook event catalogue into UI decisions. The server decides what the caller may subscribe to, through `actions.subscribe` on each catalogue entry (the caller holds the event's read rule). This file reads that flag, so no client re-derives the rule.

## Key elements
- `eventOptionProps(entry)`: returns `{ disabled: boolean }` for Vuetify's `item-props` on the events multiselect. Events the caller may not subscribe to (`!entry.actions.subscribe`) are shown but can't be picked.
- `isStreamLocked(stored, catalogue)`: returns a boolean that is set when the stored `eventTypes` filter names an event the caller may not subscribe to. A stored `*` counts as naming every event. It is set when any catalogue entry has `subscribe` false and is either covered by `*` or listed by name in `stored`.

## Relationships
- Takes the `WebhookEventCatalogEntry` type from `@types`.
- `src/modules/webhooks/views/WebhookCreate.vue` and `src/modules/webhooks/views/WebhookEdit.vue` are the neighbors that use these helpers. The create form's events picker fits `eventOptionProps`, and the edit form's field locking fits `isStreamLocked`. The file content itself doesn't show these call sites.
- `src/modules/webhooks/tests/event-options.spec.ts` tests this module.
- `src/modules/webhooks/index.ts` is a neighbor in the graph. The file doesn't show how the two are connected.

## Notes
- `isStreamLocked` exists because the server rejects changes to url or events on such a subscription with 403 `WEBHOOK_EVENT_READ_REQUIRED`. The form locks those two fields instead of offering a save that would fail.
- The catalogue is "as this caller sees it". The result depends on the caller's permissions, not on a global list.
- Both functions are pure and have no side effects.
