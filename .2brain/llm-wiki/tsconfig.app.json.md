---
source: tsconfig.app.json
generated_at: 2026-12-14T15:14:03.001376+00:00
model: claude-code:claude-sonnet-5-5
---

# tsconfig.app.json

## Purpose
TypeScript project configuration for the application code (Vue app plus the generated API client). It extends a Vue DOM base config and is type-check-only (`noEmit`). It deliberately excludes `tests/` so Cypress and Vitest ambient types stay in their own projects.

## Key elements
- `extends`: the `@vue/tsconfig` package's `tsconfig.dom.json` (resolved from `node_modules`, not a file in this repo).
- `include`: `src/**/*` (including `.vue`), `contracts/rest.generated/**/*`, `contracts/asyncapi.generated.ts` and `contracts/permission-vocabulary.generated.ts`. The two `.generated.ts` entries are generated outputs that are not checked into the repo (they are listed by path only).
- `exclude`: `src/modules/*/tests/**`.
- `compilerOptions`:
  - `target: ESNext`, `lib: ["ESNext", "DOM"]`, `strict: true`.
  - `composite: true` and `noEmit: true`, with incremental info written to `./node_modules/.tmp/tsconfig.app.tsbuildinfo`.
  - `types: ["vite/client"]` only.
- `paths` aliases:
  - `@/*` maps to `./src/*`, and `@types` maps to `./src/types`.
  - `@api` maps to `contracts/rest.generated/index`.
  - `@api/schemas` maps to `schemas.zod`, `@api/error-codes` to `error-codes`, `@api/routes` to `routes`, and `@api/upload-types` to `upload-types`. All of these resolve inside `contracts/rest.generated/`.
  - `@api/permission-vocabulary` maps to `contracts/permission-vocabulary.generated`.

## Relationships
No graph neighbors. It references the `contracts/` generated outputs and `src/` by path, and it relies on the `@vue/tsconfig` package. Its comments say Cypress and Vitest support code belongs to separate projects.

## Notes
- The `@api*` aliases exist so that modules at different folder depths import the generated client from one place. Moving the generated output then means changing one entry here.
- Path aliases are resolved by TypeScript only in this file. Any bundler or test runner needs its own matching alias configuration, but nothing here shows how that is set up.
- The file contains comments, so it is parsed as JSONC.
