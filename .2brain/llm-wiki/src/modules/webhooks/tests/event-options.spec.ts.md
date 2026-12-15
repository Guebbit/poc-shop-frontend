---
source: src/modules/webhooks/tests/event-options.spec.ts
source_sha256: 4c7fde505f32a6321618a7e68d2770973fb45b772cabd694bcaa68962f6ee0ea
context_sha256: 886571e881ce57ef79579d63f40e0094d085b9311d4863bac6615b3a48d6ba24
generated_at: 2026-12-14T13:16:14.824593+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/webhooks/tests/event-options.spec.ts

## Purpose
Vitest unit tests for the two decisions the webhook forms take from the event catalogue: which event options a user can pick, and whether a stored filter locks the url and events fields. The tests pin the behavior of the helpers in `src/modules/webhooks/domain/event-options.ts`.

## Key elements
- `CATALOGUE`: fixture of `WebhookEventCatalogEntry[]` modelling a manager's view. `note.published` is subscribable (`actions.subscribe: true`) and `user.updated` is not (`false`).
- `describe('eventOptionProps')`: checks that `eventOptionProps(entry).disabled` is `[false, true]` across the catalogue, so options the caller can't subscribe to are disabled.
- `describe('isStreamLocked')`: covers these cases:
  - A filter that names an event the caller can't read (`['note.published', 'user.updated']`) is locked.
  - `['*']` is locked, because it names every event.
  - A filter of readable events only (`['note.published']`) is not locked.
  - `['*']` is not locked when every catalogue entry has `subscribe: true`.
  - `['*']` is not locked against an empty catalogue, i.e. before the catalogue has loaded.

## Relationships
- Imports `eventOptionProps` and `isStreamLocked` from `src/modules/webhooks/domain/event-options.ts`, the only module under test.
- Imports the `WebhookEventCatalogEntry` type from `@types`.

## Notes
- The tests treat `actions.subscribe` as the permission signal for both functions. A missing or unloaded catalogue never locks a stream.
- The empty-catalogue case is deliberate. It stops the form from locking fields while the catalogue is still loading.
