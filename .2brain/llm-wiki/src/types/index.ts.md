---
source: src/types/index.ts
source_sha256: eca2ef7d86deb8dc38dcb626129774215ced24eedd5a18aae1dc32f0a9a9950e
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-19T11:55:24.992389+00:00
model: claude-code:claude-sonnet-5-5
---

# src/types/index.ts

## Purpose
A barrel file that exposes the app's generated types (the Orval REST client types and the AsyncAPI feed types) through one import path, `@/types`. It holds no types of its own. View-only types that a single module owns (`realtime`, `webhooks`) live in that module's own `types.ts`.

## Key elements
- `export type * from '@api'`: re-exports the Orval-generated REST types as types only.
- `export * from '../../contracts/asyncapi.generated'`: re-exports the generated AsyncAPI types.

## Relationships
- No dependency-graph neighbors are listed. The file only re-exports from the generated REST package (`@api`) and the generated AsyncAPI module.

## Notes
- `export type *` is deliberate. `@api` also exports a runtime client and some runtime enum constants, and the type-only re-export leaves those out. A `.vue` file can't pull runtime values from `@api` through this barrel, so the barrel doesn't become a way around the `@api` import ban that `eslint.config.ts` enforces on components.
- Runtime enums that templates need live in each module's own `<module>/enums.ts`, not here.
- The AsyncAPI re-export is a plain `export *`, so it passes through everything the generated file exports.
- Both sources are committed codegen output, not hand-written code. The AsyncAPI file is written by `npm run gen:asyncapi` from `asyncapi.yaml` and sits next to the REST client's output. Change the generator inputs and regenerate instead of editing the output.
- The AsyncAPI types come from the same generator as the paired backend but from a different input. The queue channels stay on the backend side.
