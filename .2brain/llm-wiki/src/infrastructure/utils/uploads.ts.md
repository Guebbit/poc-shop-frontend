---
source: src/infrastructure/utils/uploads.ts
source_sha256: f9c6550d8b776b8f2a3fd4d52e176a7d562d13d0933b168adfc83eaae1117ecf
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-19T11:05:41.039664+00:00
model: claude-code:claude-sonnet-5-5
---

# src/infrastructure/utils/uploads.ts

## Purpose
Client-side mirror of the backend's image-upload limits, plus a reusable Zod rule built from them. It is a UX affordance only: it spares users from waiting out a large upload just to be rejected. The backend independently re-checks Content-Type and magic bytes.

## Key elements
- `ACCEPTED_IMAGE_ACCEPT_ATTRIBUTE`: the `ACCEPTED_UPLOAD_TYPES` list joined with commas, for a file input's `accept` attribute. Because it comes from the same list as validation, the picker filter and the rule can't disagree.
- `MAX_UPLOAD_BYTES`: the maximum upload size in bytes. It reads `runtimeValue('MAX_UPLOAD_BYTES')`, then `import.meta.env.VITE_MAX_UPLOAD_BYTES`, and falls back to 5 MB if the result is non-numeric or zero.
- `MAX_UPLOAD_SIZE_LABEL`: `MAX_UPLOAD_BYTES` formatted for display with `formatFileSize`. It is computed once, at module load.
- `isAcceptedImageType(file)`: checks the file's declared type against `ACCEPTED_UPLOAD_TYPES`. The check is case-sensitive.
- `isWithinUploadSizeLimit(file)`: returns `true` when the file is no larger than `MAX_UPLOAD_BYTES`.
- `imageUploadSchema`: an optional Zod schema, meant to be `.extend()`ed into form schemas. It checks `instanceof(File)`, then the type, then the size. Error messages are lazy thunks that call `translate(...)`:
  - `image-upload-form.wrong-type`
  - `image-upload-form.size-exceeded`, which receives `{ size }`

## Relationships
No graph neighbors are listed. The file only imports these modules directly:
- `@api/upload-types`: supplies `ACCEPTED_UPLOAD_TYPES`, which is generated from the API contract.
- `@guebbit/js-toolkit`: supplies `formatFileSize`, `isAcceptedFileType` and `isWithinFileSize`.
- `@/i18n`: supplies `translate` for the error messages.
- `@/infrastructure/runtime-config`: supplies `runtimeValue` for the per-deployment size override.
- `zod`: used to build the schema.

## Notes
- The accepted types come from the contract, but the size limit cannot, so it is restated here. Deployments must keep it aligned with the backend's `NODE_MAX_UPLOAD_BYTES`, either through runtime config or `VITE_MAX_UPLOAD_BYTES`.
- Type matching is case-sensitive on purpose. The backend's fileFilter compares verbatim, so lowercasing here would accept files the server then rejects.
- Type and size are separate predicates so each failure gets its own message.
- Error messages are thunks, so they resolve at parse time against the active locale rather than at import.
- The schema sits next to the limits because several forms share it. Keeping the rule and the numbers together stops them drifting apart.
