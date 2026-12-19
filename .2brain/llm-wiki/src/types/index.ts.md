---
source: src/types/index.ts
<<<<<<< HEAD
source_sha256: eca2ef7d86deb8dc38dcb626129774215ced24eedd5a18aae1dc32f0a9a9950e
context_sha256: 7d46d5e3f5b01531a96d9a0980357cad686f5e4baacc4e07a41859f73cdecf22
generated_at: 2026-12-14T13:24:40.279461+00:00
=======
generated_at: 2026-12-19T06:23:49.295571+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# src/types/index.ts

## Purpose
<<<<<<< HEAD
A barrel file that gives the app a single import path, `@/types`, for its generated types: the Orval-generated REST types and the generated AsyncAPI feed types. It owns no types itself. View-only types that belong to one module (`realtime`, `webhooks`) stay in that module's own `types.ts`.

## Key elements
- `export type * from '@api'` re-exports only the types from the Orval-generated REST package. It is type-only on purpose (see Notes).
- `export * from '../../contracts/asyncapi.generated'` re-exports the generated AsyncAPI types through the same path.

## Relationships
- `docs/reference/src-app.md` is the only graph neighbor. It is the reference doc for the app source tree, and this barrel sits within that tree.
- The barrel reads from two generated sources, both committed codegen output rather than source this module owns: `@api` (the REST client package) and the generated AsyncAPI file under `contracts/`.

## Notes
- The REST re-export uses `export type *` because `@api` also exports the runtime client and some runtime enum constants. A `.vue` file that imported those through this barrel would get around the `@api` import ban that `eslint.config.ts` enforces on components.
- Runtime enums that a template needs live in each module's own `<module>/enums.ts`, not here.
- The AsyncAPI re-export is a plain `export *`, so it is not restricted to types the way the REST one is.
- The AsyncAPI file is written by `npm run gen:asyncapi` from `asyncapi.yaml`. It uses the same generator as the paired backend but a different input, and the queue channels stay in the backend.
- Don't edit the generated sources by hand. Regenerate them instead.
=======
A barrel file that exposes the app's generated types through one import path, `@/types`. It combines the Orval-generated REST client types with the generated AsyncAPI feed types. It owns no types itself.

## Key elements
- `export type * from '@api'`: re-exports only the types from the Orval-generated REST package. The export is type-only on purpose.
- `export * from '../../contracts/asyncapi.generated'`: re-exports everything from the generated AsyncAPI file.

## Relationships
The file has no graph neighbors, so the dependency graph shows nothing importing it and nothing it imports. Its only references are the two module specifiers it re-exports from:
- `@api`: the Orval-generated REST package. Only its types pass through this barrel. Its runtime client and enum constants do not.
- `../../contracts/asyncapi.generated`: the generated AsyncAPI file. It sits next to the REST client's output.

## Notes
- The REST re-export is type-only so a `.vue` file can't reach the runtime client or enums through `@/types`. That would get around the `@api` import ban that `eslint.config.ts` enforces on components.
- Runtime enums that a template needs live in each module's own `<module>/enums.ts`.
- Types that only one module uses, such as `realtime` and `webhooks`, live in that module's own `types.ts`. They are not put here.
- Both sources are generated code that the repo commits. Don't edit them by hand. Change the generator input and regenerate. `npm run gen:asyncapi` writes the AsyncAPI file from `asyncapi.yaml`.
- The AsyncAPI generator is the same one the paired backend uses, but it reads a different input. The queue channels stay in the backend.
>>>>>>> core
