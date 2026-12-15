---
source: src/infrastructure/utils/uploads.ts
source_sha256: f9c6550d8b776b8f2a3fd4d52e176a7d562d13d0933b168adfc83eaae1117ecf
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T10:04:18.511952+00:00
model: claude-code:claude-sonnet-5-5
---

# src/infrastructure/utils/uploads.ts

## Purpose
Client-side mirror of the backend's image-upload limits, plus a reusable Zod rule built from them. It is a UX affordance only: it spares users from waiting out a large upload just to be rejected. The backend independently re-checks Content-Type and magic bytes.

## Key elements
- `ACCEPTED_IMAGE_ACCEPT_ATTRIBUTE`: `ACCEPTED_UPLOAD_TYPES` joined with commas, for a file input's `accept` attribute.
- `MAX_UPLOAD_BYTES`: maximum upload size in bytes. It is read from `runtimeValue('MAX_UPLOAD_BYTES')`, falling back to `import.meta.env.VITE_MAX_UPLOAD_BYTES`. A non-numeric or zero value falls back to 5 MB.
- `MAX_UPLOAD_SIZE_LABEL`: `MAX_UPLOAD_BYTES` formatted for display with `formatFileSize`, computed once at module load.
- `isAcceptedImageType(file)`: checks the file's declared type against `ACCEPTED_UPLOAD_TYPES` using `isAcceptedFileType` with `caseSensitive: true`.
- `isWithinUploadSizeLimit(file)`: checks the file size against `MAX_UPLOAD_BYTES` using `isWithinFileSize`.
- `imageUploadSchema`: optional Zod schema. It requires a `File` instance, then applies the type check and the size check. It is meant to be `.extend()`ed into form schemas.

## Relationships
- The graph lists no neighbors for this file.
- Imports `ACCEPTED_UPLOAD_TYPES` from `@api/upload-types`, a list generated from the API contract.
- Uses `formatFileSize`, `isAcceptedFileType` and `isWithinFileSize` from `@guebbit/js-toolkit`.
- Uses `translate` from `@/i18n` for validation messages.
- Uses `runtimeValue` from `@/infrastructure/runtime-config` for the per-deployment size override.
- The comments say four forms across two domains share `imageUploadSchema`. No importing files are listed in the graph.

## Notes
- The types come from the contract, but the size limit is a restated number, since the contract cannot carry it. Deployments must keep it in line with the backend's `NODE_MAX_UPLOAD_BYTES`.
- The type check is case-sensitive on purpose, because the backend's fileFilter compares verbatim. Lowercasing here would accept files the server then rejects.
- The type and size checks are separate predicates so each failure gets its own message.
- Error messages are thunks that call `translate` at parse time, so they follow the active locale. A non-`File` value gets the same "wrong-type" message as a disallowed type.
- The size error message interpolates `MAX_UPLOAD_SIZE_LABEL`.
