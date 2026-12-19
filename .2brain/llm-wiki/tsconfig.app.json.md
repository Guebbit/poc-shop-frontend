---
source: tsconfig.app.json
<<<<<<< HEAD
generated_at: 2026-12-14T15:14:03.001376+00:00
=======
generated_at: 2026-12-19T06:49:58.796755+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# tsconfig.app.json

## Purpose
<<<<<<< HEAD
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
=======
TypeScript project configuration for the application source itself, including the generated API client and contract files. It extends the Vue DOM base config and is type-check only (`noEmit`). Test support code is deliberately kept out, because Cypress (`support/e2e`) and Vitest (`support/unit`) need their own ambient types and have separate projects.

## Key elements
- **`extends`**: `@vue/tsconfig/tsconfig.dom.json`, a base config from the `@vue/tsconfig` package rather than a file in this repository.
- **`include`**:
  - `contracts/rest.generated/**/*`
  - `contracts/asyncapi.generated.ts`
  - `contracts/permission-vocabulary.generated.ts`
  - `src/**/*`
  - `src/**/*.vue`
- **`exclude`**: `src/modules/*/tests/**`.
- **Compiler options**:
  - `target` is `ESNext`.
  - `lib` is `ESNext` and `DOM`.
  - `strict` is on.
  - `composite` is on and `noEmit` is on.
  - `tsBuildInfoFile` is `./node_modules/.tmp/tsconfig.app.tsbuildinfo`.
  - `types` is `["vite/client"]` only.
- **`paths` aliases**:
  - `@/*` maps to `./src/*`.
  - `@types` maps to `./src/types`.
  - `@api` maps to `contracts/rest.generated/index`.
  - `@api/schemas` maps to `contracts/rest.generated/schemas.zod`.
  - `@api/error-codes` maps to `contracts/rest.generated/error-codes`.
  - `@api/routes` maps to `contracts/rest.generated/routes`.
  - `@api/upload-types` maps to `contracts/rest.generated/upload-types`.
  - `@api/permission-vocabulary` maps to `contracts/permission-vocabulary.generated`.

## Relationships
No graph neighbors. The file refers to these things by path or name:
- the `@vue/tsconfig` base config (an external package)
- the `contracts/` generated outputs. The `include` list names `contracts/asyncapi.generated.ts` and `contracts/permission-vocabulary.generated.ts`, which are generated outputs and may not be present in the repository until generated.
- the `src/` tree
- the separate Cypress and Vitest test projects mentioned in its comments

## Notes
- The `@api*` aliases exist so module stores don't need relative paths to the generated client from varying folder depths. If the generated output moves, only these entries need to change.
- The aliases only affect TypeScript resolution here. This file doesn't show whether the bundler or test runner has matching aliases.
- `types` is limited to `vite/client`, so Cypress and Vitest globals are not available in files this project covers.
- `src/modules/*/tests/**` is excluded even though it is under `src/**/*`.
>>>>>>> core
