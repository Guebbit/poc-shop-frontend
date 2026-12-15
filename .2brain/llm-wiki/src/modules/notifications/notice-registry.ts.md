---
source: src/modules/notifications/notice-registry.ts
source_sha256: 99edce8ca9928b348c33dd4773f43b91b2c94474ec890ad0f8dc2b908dc262fb
context_sha256: 4caa51e3cf13a47cb82fae6a49708ec3d4d82698fe45fed124c8984a75efc43d
generated_at: 2026-12-14T11:40:52.860854+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/notifications/notice-registry.ts

## Purpose
The notification bell's registry of notice codes: how each code is worded and where it links. The `notifications` module owns it, and other modules register entries for the codes they own from their `setup`. Dependencies therefore run contributor → owner, and the kernel holds no notification vocabulary. The registry is reactive, so a computed that read a code before it was registered re-runs once it is.

## Key elements
- `NoticeContext`: what a notice's wording needs from the reader. It has `preferred` (language order for record names), `translate`, `formatDate` (ISO date) and `formatDay` (plain `YYYY-MM-DD` site day, which no zone moves).
- `NoticeTarget`: a link destination, either `{ route, params? }` (a route name plus its path params) or `{ path }` (a server-named app path, query included, kept as a string because a `{ path }` location object drops the query on resolve).
- `StoredNotice`: the minimal stored row the registry knows, `{ code }`.
- `AppNotice<TNotice>`: one code's entry.
  - `describe(notice, context)` returns the sentence.
  - `target?(notice)` returns an optional `NoticeTarget`.
- `registerNotices(notices)`: merges a `code → AppNotice` map into the registry. It throws if any code is already registered.
- `noticeOf(code)`: returns the registered entry, or `undefined` for an unknown code.

## Relationships
The listed neighbors are the module's own files and `src/modules/shop-tasks/describe.ts`. Only what the file itself shows is stated here.
- `notice-registry.spec.ts` sits alongside it as its test. `src/modules/shop-tasks/describe.ts` is the likely kind of contributor the header describes (a module registering entries for codes it owns), but this file doesn't confirm that.
- The file imports only `shallowRef` from `vue` and the `RouteParamsRawGeneric` type from `vue-router`. It imports nothing from its neighbors.
- The header says a module that owns a code registers it from its `setup`, and that the bell reads the registry.

## Notes
- `registeredNotices` is a `shallowRef` that is replaced whole on each registration, not mutated. This is what triggers readers to re-run.
- `AppNotice` uses method syntax on purpose. Method bivariance lets an entry narrow `notice` to its own code's variant.
- A module that skips `registerNotices` gets generic, link-less notifications for its codes. `noticeOf` also returns `undefined` for a code from a newer backend that no enabled module declares.
- Both `registerNotices` and `noticeOf` use `Object.hasOwn`, so inherited keys such as `toString` aren't treated as codes.
