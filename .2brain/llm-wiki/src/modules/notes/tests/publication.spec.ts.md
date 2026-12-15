---
source: src/modules/notes/tests/publication.spec.ts
source_sha256: e955a5b5910c6e37e42ae177359c5fa688648ba7e1a9ab65da26795962f1a224
context_sha256: a67320e1f4403928b48d69e0a1a2af6d3668c1ec84db8a2508aadabd65071ced
generated_at: 2026-12-14T11:37:13.032985+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/notes/tests/publication.spec.ts

## Purpose
Vitest spec for `publicationOf`, the notes module's single rule for deciding a note's publication state from its `status` and `publishedAt`. The input space is three statuses times a date present or absent, so the spec enumerates every case instead of using property-based testing. It pins one trap: `publishedAt` is stamped on first publish and never cleared, so the date alone must never read as "live".

## Key elements
- `FIRST`: a fixed ISO timestamp (`2026-01-01T00:00:00.000Z`) used as the first-publish stamp.
- Table test (`it.each`) covering all six status/date combinations. Expected results:
  - `published` with a date: `{ state: 'live', firstPublishedAt: FIRST }`.
  - `published` without a date: `{ state: 'live', firstPublishedAt: undefined }`. The contract makes the date optional.
  - `archived` or `draft` with a date: `{ state: 'withdrawn', firstPublishedAt: FIRST }`.
  - `archived` or `draft` without a date: `{ state: 'never' }`.
- "never reads the date alone as live": loops over every `NoteStatus` value except `'published'`, passes `publishedAt: FIRST`, and asserts the state is not `'live'`.
- "keeps the first publish when a note is published again": a `published` note with a date keeps `firstPublishedAt` equal to `FIRST`.

## Relationships
- `src/modules/notes/domain/index.ts`: the import path (`../domain`) from which the spec gets `publicationOf`.
- `src/modules/notes/domain/publication.ts`: the module that defines the rule under test, which this spec covers.
- `src/modules/notes/enums.ts`: supplies `NoteStatus`. The loop test iterates all of its values, so a newly added status is automatically checked against the "never live" rule.

## Notes
- The table uses string literals (`'published'`, `'archived'`, `'draft'`) with `as const`, not `NoteStatus` members. The loop test compares against the literal `'published'`.
- The table lists only the three known statuses, so it does not cover a newly added `NoteStatus`. Only the loop test would catch that.
