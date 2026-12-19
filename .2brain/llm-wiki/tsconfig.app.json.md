---
source: tsconfig.app.json
generated_at: 2026-12-19T12:35:38.363472+00:00
model: claude-code:claude-sonnet-5-5
---

# tsconfig.app.json

## Purpose
TypeScript project config for the application source (Vue frontend) and its generated API/contract code. It extends the Vue DOM base config and is type-check only (`noEmit`). It deliberately excludes `tests/`, because Cypress e2e and Vitest unit support code need their own ambient types and belong to separate projects.

## Key elements
- **`extends`**: the `tsconfig.dom.json` preset from the external `@vue/tsconfig` package.
- **`include`**:
  - `contracts/rest.generated/**/*`
  - the generated contract files `contracts/asyncapi.generated.ts` and `contracts/permission-vocabulary.generated.ts`
  - `src/**/*` and `src/**/*.vue`
- **`exclude`**: `src/modules/*/tests/**`.
- **Compiler options**:
  - `target: ESNext`
  - `lib: ["ESNext", "DOM"]`
  - `strict: true`
  - `composite: true`
  - `noEmit: true`
  - `tsBuildInfoFile` is `./node_modules/.tmp/tsconfig.app.tsbuildinfo`.
  - `types: ["vite/client"]`
- **`paths` aliases**:
  - `@/*` → `./src/*`
  - `@types` → `./src/types`
  - `@api` → `contracts/rest.generated/index`
  - `@api/schemas` → `contracts/rest.generated/schemas.zod`
  - `@api/error-codes` → `contracts/rest.generated/error-codes`
  - `@api/routes` → `contracts/rest.generated/routes`
  - `@api/upload-types` → `contracts/rest.generated/upload-types`
  - `@api/permission-vocabulary` → `contracts/permission-vocabulary.generated`

## Relationships
No graph neighbors. It depends on the external `@vue/tsconfig` base config. It covers the generated files under `contracts/`, which are listed in `include` and exposed through the `@api*` aliases.

## Notes
- The `@api*` aliases mean module stores import the generated client without relative paths. Per the file's comment, moving the generated output then only needs a one-line change here.
- `types` is limited to `vite/client`, so Cypress and Vitest globals are not available in this project.
- Paths are not resolved at runtime by `tsc`. Any bundler or test runner needs matching alias config.
- The file has `//` comments, so it relies on JSONC parsing, which TypeScript supports.
