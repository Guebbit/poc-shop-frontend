---
source: scripts/contracts/shared-rules/generate-spec.ts
source_sha256: 2e85488402b3c0969aa34903f25a8fd66021b9362cfbb31d97b6df8af789c264
context_sha256: 14c639e14cc471487197e81dcdc6907ab3ac41341a130632739a1f4a33d03255
generated_at: 2026-12-14T09:31:58.005761+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/contracts/shared-rules/generate-spec.ts

## Purpose
Type-only module defining the "spec" a rules file declares to describe how it becomes a committed `as const` TypeScript file. It is read by `generate-shared-rules.ts` at generation time, never at runtime. The shapes mirror the backend's generator, so a rules file written for one side reads the same on the other. See `docs/understand/shared-rules.md`.

## Key elements
- `GenerateShape`: union `'verbatim' | 'keyed-list'`. `verbatim` dumps the parsed data as an `as const` literal; `keyed-list` turns a list of `{ value, description }` into `{ KEY: 'value' }` with one JSDoc per key.
- `GeneratedExport`: one exported constant in the generated file. It has `exportName`, `shape`, an optional `field` (the top-level field it comes from; the whole document when absent), and `description` (the constant's docblock).
- `GenerateSpec`: what a rules file generates. It has `out`, the repo-relative path of the gitignored generated file, and `exports`, a readonly ordered list of `GeneratedExport`.
- `KeyedEntry`: one entry of a `keyed-list`, with `value` (the wire string, from which the constant's key is derived) and `description` (the key's docblock).

## Relationships
- `rules.ts` and `render.ts` sit alongside it in the same directory and are its graph neighbors. This file holds only type declarations and no imports are visible here, so the exact dependency direction is not shown.
- `shared-rules-render.spec.ts` is the unit test linked to it through the graph, in the context of the render step.

## Notes
- Contains only types and interfaces, with no runtime code.
- The generated output file is gitignored, per the `out` field's doc comment.
