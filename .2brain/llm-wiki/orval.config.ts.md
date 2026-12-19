---
source: orval.config.ts
generated_at: 2026-12-19T10:44:58.562146+00:00
model: claude-code:claude-sonnet-5-5
---

# orval.config.ts

## Purpose
Orval configuration that generates the project's API client from `openapi.yaml`. It defines two outputs: typed axios functions with TypeScript types, and Zod schemas for validating forms and API responses. Both are generated from the same spec, so they stay in sync with it.

## Key elements
- **`contentTypeOperationNames`** is a transformer applied to the `api` output.
  - With `splitByContentType`, Orval names the split functions with a `WithJson` or `WithFormData` suffix.
  - For JSON bodies, the transformer strips the trailing `WithJson`, so existing JSON call sites keep their plain names.
  - For `multipart/form-data` bodies, it renames the trailing `WithFormData` to `WithMultipart`.
  - Operations with one content type are returned unchanged.
  - It exists for eight operations that accept the same payload as JSON or multipart: replace/update account, create/replace/update user, and create/replace/update product. Orval only generates FormData encoding for operations with a single content type.
- **Default export (`defineConfig`)** has two targets:
  - **`api`**
    - Reads `./openapi.yaml` and writes a single generated file, `index.ts`, under `contracts/rest.generated/`, in `single` mode.
    - Leaves `client` at Orval's default, `axios-functions`.
    - Routes all calls through the `orvalMutator` mutator in `src/infrastructure/http/index.ts`.
    - Sets `splitByContentType: true` and uses the transformer above.
  - **`zodSchemas`**
    - Reads the same spec and writes `schemas.zod.ts` under `contracts/rest.generated/` with `client: 'zod'`.
    - Sets `override.zod.strict` to `true` for response, body, query, param and header, so Orval emits `zod.strictObject`.

## Relationships
The dependency graph lists no neighbors, and the file imports only the `orval` and `@orval/core` packages. The config also refers to some files by path, which are not graph dependencies:
- `openapi.yaml` is the input for both targets.
- `src/infrastructure/http/index.ts` supplies `orvalMutator`, which handles auth headers and token refresh. Its second `options` parameter makes every generated function accept an `options?` argument forwarded to axios. The image uploads use this to pass `onUploadProgress`.
- The generated outputs go to the `contracts/rest.generated/` directory. The Zod schemas are imported through `@api/schemas`.

## Notes
- The generated files are never hand-edited. The comments say the Zod schemas must never be hand-written.
- Strict mode is deliberately blanket. All 92 object schemas in the spec are `additionalProperties: false`. The free-form maps (`ErrorItem.details` and the audit `metadata`) generate as `zod.record` and are unaffected. If a schema needs to accept unknown keys, model it as a free-form map in the spec. Do not turn strict mode off.
- There is intentionally no `mocks` block. Dev and e2e run against the backend's demo profile, which is the real API running in memory with seeded data. If a backend-less mode is ever needed, the comments suggest `mode: 'split'` plus `mock: true`, which would emit MSW handlers into a separate `index.msw` file.
- Both outputs use `mode: 'single'`.
