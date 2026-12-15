---
source: shared/rules/schemas/static-pages.generated.schema.json
source_sha256: 99dc2d4bdddaad179a77848423d6e0b93412c3904ec1774fb11398d1bba07bef
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T09:48:59.592500+00:00
model: claude-code:claude-sonnet-5-5
---

# shared/rules/schemas/static-pages.generated.schema.json

## Purpose
A JSON Schema (draft 2020-12) that validates a "static pages" configuration object. The `.generated` name suggests it is produced by tooling rather than hand-edited, but the file itself doesn't say how it is generated.

## Key elements
- **Root object**: `type: object`, with `additionalProperties: false`, so no keys other than `pages` are allowed.
- **`pages`** (required): an array with `minItems: 1`, so it can't be empty.
- **`pages` items**: strings that must match `^[a-z]+$`. That means lowercase ASCII letters only, with no digits, hyphens, underscores, slashes or uppercase.

## Relationships
No graph neighbors are listed, so no interactions are visible from this file. It is a standalone schema, and whatever consumes or generates it is not shown here.

## Notes
- The pattern rejects multi-word slugs such as `about-us` or `privacy_policy`. Only single lowercase words like `about` or `contact` pass.
- The schema doesn't enforce uniqueness (`uniqueItems` is not set), so duplicate page names are valid.
- Because the file is marked generated, changes should probably be made at the source that produces it rather than by editing the JSON directly. That is an inference from the filename, not something stated in the file.
