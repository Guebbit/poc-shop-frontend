---
source: tests/lighthouse/site.ts
source_sha256: 2d2d0547719bbd195089ba4cf5cfaddcef347f6be4592663539d9f3bc085be7d
context_sha256: 529e2c1132a0cc53ed5d5d4d3d3848eb222f7693118314d22a0509e7a4f4fd48
generated_at: 2026-12-14T14:24:08.051004+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/lighthouse/site.ts

## Purpose
Holds the Lighthouse cases and exceptions that belong to no module: the shell's landing page, plus the audit exceptions that every case accepts. The module comment points to `docs/understand/tours.md` for the broader convention.

## Key elements
- `siteCases`: a readonly `LighthouseCase[]` with one entry, `{ name: 'shell/home', route: '/en', seo: true }`. This is the landing page (hero, consent banner), which is public and crawlable.
- `SITE_EXCEPTIONS`: a readonly `Record<string, string>` mapping an audit id to the reason it is accepted for every case. It is currently empty.

## Relationships
- Imports the `LighthouseCase` type from `tests/support/lighthouse/case.ts`, which defines the shape of each case.
- `scripts/lighthouse/run.ts` is a graph neighbor. The file itself doesn't show how the runner consumes these exports.

## Notes
- A stale exception fails the run, so remove an entry as soon as its cause is gone.
- Each exception's value is the reason it exists. Record the reason when adding one.
- Cases for specific modules live with those modules, not here.
