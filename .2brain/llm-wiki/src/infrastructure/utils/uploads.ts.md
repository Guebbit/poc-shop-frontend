---
source: src/infrastructure/utils/uploads.ts
source_sha256: f9c6550d8b776b8f2a3fd4d52e176a7d562d13d0933b168adfc83eaae1117ecf
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
<<<<<<< HEAD
generated_at: 2026-12-14T10:04:18.511952+00:00
=======
generated_at: 2026-12-19T06:10:06.318923+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# src/infrastructure/utils/uploads.ts

## Purpose
Client-side mirror of the backend's image-upload limits, plus a reusable Zod rule built from them. It is a UX affordance only: it spares users from waiting out a large upload just to be rejected. The backend independently re-checks Content-Type and magic bytes.

## Key elements
<<<<<<< HEAD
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
=======
- `ACCEPTED_IMAGE_ACCEPT_ATTRIBUTE`: `ACCEPTED_UPLOAD_TYPES` joined with commas, for a file input's `accept` attribute. It comes from the same source as the validation rule, so the picker filter and the validation can't disagree.
- `MAX_UPLOAD_BYTES`: the maximum upload size in bytes. It reads `runtimeValue('MAX_UPLOAD_BYTES')`, then `import.meta.env.VITE_MAX_UPLOAD_BYTES`, and falls back to 5 MB if the result is non-numeric or zero.
- `MAX_UPLOAD_SIZE_LABEL`: `MAX_UPLOAD_BYTES` formatted for display with `formatFileSize`. It is computed once and used in the hint and the error message.
- `isAcceptedImageType(file)`: checks the file's declared type against `ACCEPTED_UPLOAD_TYPES`. The check is case-sensitive.
- `isWithinUploadSizeLimit(file)`: true when the file is no larger than `MAX_UPLOAD_BYTES`.
- `imageUploadSchema`: an optional Zod schema that requires a `File`, then checks type, then checks size. It is meant to be `.extend()`ed into form schemas.

## Relationships
No graph neighbors are listed for this file. Its imports are:
- `@api/upload-types` supplies `ACCEPTED_UPLOAD_TYPES`, which the source comments say is generated from the API contract.
- `@guebbit/js-toolkit` supplies `formatFileSize`, `isAcceptedFileType` and `isWithinFileSize`.
- `@/i18n` supplies `translate`, used for the error messages.
- `@/infrastructure/runtime-config` supplies `runtimeValue`, the per-deployment size override.
- `zod` provides the schema.
- Per the source comments, four forms across two domains share `imageUploadSchema`.

## Notes
- The accepted types come from the contract, but the size can't. It is restated here and must be configured to follow the backend's `NODE_MAX_UPLOAD_BYTES`.
- Type matching is deliberately `caseSensitive: true`. The backend's fileFilter compares verbatim, so lowercasing here would accept files the server then rejects.
- Type and size are separate predicates so each failure gets its own message.
- Error messages are thunks resolved at parse time, so they follow the active locale. The `File` instance check and the type check both use the `image-upload-form.wrong-type` key. The size check uses `image-upload-form.size-exceeded` with a `size` parameter.
- The rule sits beside the limits on purpose, so the rule and the numbers don't drift apart.
>>>>>>> core
