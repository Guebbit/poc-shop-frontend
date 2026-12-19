---
source: orval.config.ts
<<<<<<< HEAD
generated_at: 2026-12-14T09:25:14.586373+00:00
=======
generated_at: 2026-12-19T05:57:57.764716+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# orval.config.ts

## Purpose
<<<<<<< HEAD

Orval configuration that generates the API client from `openapi.yaml`. It produces two outputs under `contracts/rest.generated/`: typed axios functions with TS types, and matching Zod schemas. It also defines a transformer that keeps operation names stable when an operation is split by content type.

## Key elements

- **`contentTypeOperationNames`** (`GeneratorVerbOptions` → `GeneratorVerbOptions`): Orval transformer. For `application/json` bodies it strips a trailing `WithJson` from `operationName`. For `multipart/form-data` bodies it rewrites a trailing `WithFormData` to `WithMultipart`. Other verbs pass through unchanged.
- **`api` output**: `mode: 'single'`, written to `contracts/rest.generated/index.ts`. `client` is left at orval's default (`axios-functions`).
  - `mutator`: `orvalMutator`, imported from `src/infrastructure/http/index.ts`. It handles auth headers and token refresh. Its second `options` parameter makes every generated function accept an `options?` argument forwarded to axios, e.g. `onUploadProgress` for image uploads.
  - `splitByContentType: true` plus `transformer: contentTypeOperationNames`.
- **`zodSchemas` output**: `client: 'zod'`, written to `contracts/rest.generated/schemas.zod.ts` (imported via `@api/schemas`). `override.zod.strict` is set to `true` for response, body, query, param and header.
- **Default export**: `defineConfig({ api, zodSchemas })`.

## Relationships

None. This file has no graph neighbors. It is read by the orval tool and refers to other paths only as strings in its configuration.

## Notes

- Eight operations (replace/update account, create/replace/update user, create/replace/update product) accept either JSON or multipart. Orval only emits FormData encoding for operations with a single request content type. `splitByContentType` is therefore needed, and the transformer restores the plain name for JSON so existing call sites are unaffected. Multipart variants get a `WithMultipart` suffix.
- `strict` makes Zod use `strictObject`, so undeclared keys are rejected rather than stripped. It is a blanket toggle, which fits because every fixed-shape object in the spec has `additionalProperties: false`. Free-form maps (`ErrorItem.details` and the audit `metadata`) generate as `zod.record` and are unaffected. The comments say not to turn it off. If a schema needs to accept unknown keys, model it as a free-form map in the spec.
- There is deliberately no `mocks` block. Dev and e2e run against the paired backend's demo profile. If a render-only mode is ever needed, the comment suggests `mode: 'split'` with `mock: true`.
- Generated files should not be hand-edited. The Zod schemas are described as always in sync with the spec.
=======
Orval configuration that generates the project's API client from the OpenAPI spec. It defines two generation targets: typed axios functions plus TS types, and Zod schemas that mirror the OpenAPI models. Both outputs are generated, never hand-written.

## Key elements
- **`contentTypeOperationNames`**: an Orval `transformer` applied to the `api` output.
  - Eight operations accept the same payload as JSON or multipart. Orval only emits FormData encoding for operations with a single content type.
  - `splitByContentType` fixes that by generating one function per content type, with the suffixes `WithJson` and `WithFormData` appended to the operation name.
  - The transformer strips a trailing `WithJson` (via the `/WithJson$/` regex), so JSON call sites keep the plain name. It renames a trailing `WithFormData` (via `/WithFormData$/`) to `WithMultipart`. Any other content type passes through unchanged.
- **Default export (`defineConfig`)** with two targets:
  - **`api`**
    - Reads `./openapi.yaml`.
    - Writes a single file, `./contracts/rest.generated/index.ts`.
    - Uses orval's default `axios-functions` client: plain exported functions, no factory.
    - Routes every call through the `orvalMutator` mutator from `./src/infrastructure/http/index.ts`. The mutator takes a second `options` argument, so each generated function has an `options?` parameter forwarded to axios. Image uploads use this to pass `onUploadProgress`.
    - Enables `splitByContentType` and the transformer above.
  - **`zodSchemas`**
    - Reads the same spec.
    - Writes `./contracts/rest.generated/schemas.zod.ts` with `client: 'zod'`.
    - Sets `override.zod.strict` to `true` for response, body, query, param and header, so Orval emits `zod.strictObject`.

## Relationships
No dependency-graph neighbors. The config only refers to other files by path and does not import them. Its comments say the Zod schemas are imported via `@api/schemas`.

## Notes
- Strict mode rejects undeclared keys instead of silently stripping them. This matches the spec, where every object schema has `additionalProperties: false` (92 of them). The two free-form maps (`ErrorItem.details` and the audit `metadata`) generate as `zod.record` and are unaffected. The file says not to turn strict off. A schema that needs unknown keys should be modeled as a free-form map in the spec.
- There is deliberately no `mocks` block. Dev and e2e run against the paired backend's demo profile (the real API, in-memory and seeded). If a backend-less mode is ever wanted, the file's comment suggests `mode: 'split'` plus `mock: true`. That emits MSW handlers into a separate `index.msw` file, to be pulled in only through a flag-guarded dynamic import.
- Inline comments list the other output `mode` options (`single`, `split`, `tags`, `tags-split`). The current choice is `single`.
>>>>>>> core
