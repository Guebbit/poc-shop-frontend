---
source: src/modules/notifications/types.ts
source_sha256: d363f0ff2c7e10c49c955e101f884d5ed98224ba4a40874d6351ecbee037ce9e
context_sha256: d4e88a773058b4a9dd97381f4f8cb3573ada3a692ca4ec8b9ee74d5d65642f66
generated_at: 2026-12-14T11:43:14.699845+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/notifications/types.ts

## Purpose
Declares the view-only shape used by the notification bell's panel. It describes what the panel renders, assembled from the toolkit's message store. No endpoint returns these shapes directly.

## Key elements
- `InboxItem` is the only export. It is an interface for one row of the bell's panel, with these fields:
  - `id` is the notification's server id, which is also the toolkit message id.
  - `text` is the finished sentence, already in the reader's language.
  - `type` is an `EToastType` from `@guebbit/vue-toolkit`. The panel colours the row by it, and `info` is already mapped to `primary`.
  - `createdAt` is the ISO string the server sent for when it wrote the notification.
  - `target?` is an optional `NoticeTarget` for the screen the notice is about. The bell links to it only when this build ships the route and the reader may open it.
  - `unread` is true if the owner has not opened the bell since the notification arrived.
  - `audience` is a `NotificationAudience` from `@types`. `own` means the notice is about the reader as a person or buyer. `staff` means it is a work notice sent because the reader's role does that work. The panel's tabs split on this field.

## Relationships
- Imports the `NoticeTarget` type from `./notice-registry`, which supplies the type of `target`.
- Imports `EToastType` from `@guebbit/vue-toolkit` and `NotificationAudience` from `@types`.
- `index.ts` and `store.ts` are graph neighbors. The file content doesn't show how they use `InboxItem`.

## Notes
- The file contains types only, with no runtime code. All imports are `import type`.
- `target` is typed `NoticeTarget | undefined`, so it can be omitted or set to `undefined` explicitly.
