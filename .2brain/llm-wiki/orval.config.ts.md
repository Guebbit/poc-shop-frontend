---
source: orval.config.ts
generated_at: 2026-12-14T09:25:14.586373+00:00
model: claude-code:claude-sonnet-5-5
---

# orval.config.ts

## Purpose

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
