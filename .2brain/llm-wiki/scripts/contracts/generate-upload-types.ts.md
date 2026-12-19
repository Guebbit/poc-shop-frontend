---
source: scripts/contracts/generate-upload-types.ts
source_sha256: a4351576a8fb9424b9629883d5cebbeefafe68644deee95896b519c5a57a72e1
context_sha256: 3e329361d3f0c4b5be7e634db3ce9be5efc4b7f8ac1766f4d0dc9107669589aa
generated_at: 2026-12-19T10:48:27.765363+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/contracts/generate-upload-types.ts

## Purpose
A standalone `tsx` script that reads the bundled `openapi.yaml` and generates a TypeScript file listing the accepted image upload media types. The contract is the single source of truth. Both the backend's `fileFilter` and the frontend's file picker consume the generated list. It is run with `tsx scripts/contracts/generate-upload-types.ts --out <path>`.

## Key elements
- **`MediaType` / `OpenApiDocument`**: minimal interfaces covering only the parts of the OpenAPI document the script reads (`paths` → operations → `requestBody.content` → `encoding.imageUpload.contentType`).
- **`ROOT`**: the repo root, derived from `import.meta.url` because the script runs as ESM.
- **`INPUT`**: `<ROOT>/openapi.yaml`.
- **`OUTPUT`**: the absolute output path from `--out`, resolved via `requiredPath('out', ROOT)`.
- **`document`**: the YAML parsed with the `yaml` package's `parse`, cast to `OpenApiDocument`.
- **`declared`**: a `Map` from each distinct `imageUpload` contentType to the operations (`METHOD route`) that declare it. It is filled by scanning the `multipart/form-data` body of every operation.
- **`types`**: the declared contentType string split on `,` and trimmed.
- **`output`**: the generated file text. It exports `ACCEPTED_UPLOAD_TYPES` (`as const` array) and the `AcceptedUploadType` union type.

## Relationships
- **`scripts/cli.ts`**: supplies `requiredPath`, which this script uses to resolve the `--out` argument.

## Notes
- The backend keeps its own copy of this script. That copy reads the same `openapi.yaml` and writes a generated upload-types file on the backend side.
- The script exits with code 1 if upload bodies declare more than one distinct contentType list. It prints each list with the operations that declare it. The API has one list.
- If no operation declares an `imageUpload` contentType (for example a build with no upload module), `ACCEPTED_UPLOAD_TYPES` is an empty array.
- All work runs at module top level, so importing the file triggers generation and writes the output.
- Only the `multipart/form-data` content type is inspected.
- Order follows the contract's comma-separated list.
- The output file starts with a "DO NOT EDIT" header. Regenerate it with `npm run gen:api`.
