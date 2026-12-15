---
source: scripts/contracts/generate-upload-types.ts
generated_at: 2026-12-14T09:31:16.716709+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/contracts/generate-upload-types.ts

## Purpose
A standalone `tsx` script that reads the bundled `openapi.yaml` and generates a TypeScript file listing the accepted upload media types. Each multipart `imageUpload` part declares `encoding.imageUpload.contentType` (stamped by the bundler from the root's `x-image-upload-types`). The backend's `fileFilter` and the frontend's file picker both consume the output, so the contract is the single place the list is written.

## Key elements
- **`MediaType` / `OpenApiDocument`**: minimal interfaces covering only the parts of the OpenAPI document the script reads.
- **`ROOT`**: repo root, derived from `import.meta.url` because the script runs as ESM.
- **`INPUT`**: `<ROOT>/openapi.yaml`.
- **`OUTPUT`**: absolute output path from `--out`, resolved via `requiredPath('out', ROOT)`.
- **`declared`**: `Map` from each distinct `imageUpload` contentType string to the `METHOD route` operations that declare it. It is filled by scanning every path and method for `requestBody.content['multipart/form-data'].encoding.imageUpload.contentType`.
- **`types`**: the first declared contentType string, split on `,` and trimmed. It is `[]` if none is declared.
- **Generated output**: a "DO NOT EDIT" header plus two exports:
  - `ACCEPTED_UPLOAD_TYPES`: the list as a `const` array.
  - `AcceptedUploadType`: the union type of its elements.

## Relationships
- Imports `requiredPath` from `scripts/cli.ts` to read and resolve the required `--out` argument.

## Notes
- The backend keeps its own copy of this script, which writes to the backend's generated `upload-types.ts`. Both copies read the same `openapi.yaml`, which reaches the frontend as a shared file.
- The generated header names `npm run gen:api` as the regeneration command.
- If upload bodies declare more than one distinct contentType string, the script prints each string with the operations that declare it to stderr and exits with code 1. The API gets one list.
- A contract with no upload route (for example a build with no module) yields an empty list. This is deliberate, since there is no file picker to feed.
- Order is preserved from the contract.
- Usage: `tsx scripts/contracts/generate-upload-types.ts --out <path>`.
- It runs at module top level with no exported functions, so importing it would execute the generation.
