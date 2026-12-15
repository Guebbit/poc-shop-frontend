---
source: src/modules/notes/domain/index.ts
source_sha256: e69cdaaf74ff341b35166aaa552c18e8238a6e94458a5ca66db201f9778236b0
context_sha256: 31d2bbd4ae06ee366d8efc299074dd37a252ab13414613cc8f3cdccc7f142344
generated_at: 2026-12-14T11:32:34.381322+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/notes/domain/index.ts

## Purpose
The domain barrel for the notes module. It re-exports the module's pure rules so screens import from one place (`domain/`). Per its doc comment, a module gets a `domain/` folder once a rule has 2+ callers or a trap. Here, the only rule is the reading rule `publicationOf`. The comment points to `docs/understand/domain-layer.md` for background.

## Key elements
- `publicationOf` — re-exported from `./publication`. This is the module's single reading rule.
- `Publication` (type) — re-exported from `./publication`.
- `PublicationState` (type) — re-exported from `./publication`.

The file has no logic of its own. It only re-exports.

## Relationships
- `src/modules/notes/domain/publication.ts` — defines and implements everything this barrel re-exports.
- `src/modules/notes/views/NoteTarget.vue` and `src/modules/notes/views/NotesList.vue` — neighbors in the graph. The doc comment says screens import the domain barrel, so these are the likely consumers of `publicationOf`.
- `src/modules/notes/tests/publication.spec.ts` — the spec for the publication rule, and a graph neighbor of this barrel.
- `src/modules/notes/index.ts` — the module's top-level entry, also a neighbor of this barrel.

## Notes
- When you add a new domain rule, export it from this barrel so screens don't reach into individual files.
- Types are exported with `export type`, so they are erased at runtime.
