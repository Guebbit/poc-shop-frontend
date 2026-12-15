---
source: src/modules/notes/domain/publication.ts
source_sha256: 11fbdb545ee70bb7a329c0a0c36adcce92ec70f77a152dfa1f10eb6712be5667
context_sha256: 07e61e91d0b219136babde5e3cf0ad0a8964a1df88ef284c8729ccfb2b918032
generated_at: 2026-12-14T11:32:45.231418+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/notes/domain/publication.ts

## Purpose
Domain rule that reduces a note's `status` and `publishedAt` fields to a single publication reading for screens to display. It only ranks fields the server already sent. It decides nothing itself and returns a verdict, not copy. It exists because `publishedAt` is stamped on the first publish and never moved or cleared, so the date alone never means "live". The status has to decide that.

## Key elements
- `PublicationState`: the union `'live' | 'withdrawn' | 'never'`.
  - `live`: published now.
  - `withdrawn`: published once, since archived or returned to draft.
  - `never`: never published, even if archived.
- `Publication`: the result shape, `{ state, firstPublishedAt? }`. `firstPublishedAt` is the first-publish stamp, kept across archive and restore. It is absent when `state` is `never`.
- `publicationOf({ status, publishedAt })`: takes `Pick<Note, 'status' | 'publishedAt'>` and returns a `Publication`.
  - `published` returns `live`, carrying `publishedAt` through as `firstPublishedAt`.
  - `draft` or `archived` returns `withdrawn` with the stamp if `publishedAt` is set, otherwise `never`.

## Relationships
- Imports the `Note` type from `@types`.
- Neighbors:
  - `src/modules/notes/domain/index.ts`: the module's domain barrel.
  - `src/modules/notes/views/NoteTarget.vue` and `src/modules/notes/views/NotesList.vue`: the screens in the graph neighborhood, so they are likely consumers of this rule.
  - `src/modules/notes/tests/publication.spec.ts`: the spec for this rule.
- This file does not show how any of these use it. They are listed as graph neighbors only.

## Notes
- The `switch` has no default branch and covers every generated status. If the contract adds a status, this file stops compiling until the new status is placed.
- A `live` note with no `publishedAt` returns `firstPublishedAt: undefined`.
- Status decides liveness. Never infer "live" from `publishedAt`.
- The header comment links to `docs/understand/domain-layer.md` for the layering rationale.
