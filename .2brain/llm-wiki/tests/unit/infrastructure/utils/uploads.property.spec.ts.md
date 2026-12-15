---
source: tests/unit/infrastructure/utils/uploads.property.spec.ts
source_sha256: 1f300be7bd8b77703c5a52ad06f9182beb7a610651fa86e06ec64578c46b0357
context_sha256: 159984057f9844fca37dbd6aaf7afaabc64d951a6c022b5635045f60decf94c8
generated_at: 2026-12-14T14:52:07.917286+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/infrastructure/utils/uploads.property.spec.ts

## Purpose
Property-based tests (vitest + fast-check) for the upload predicates in `src/infrastructure/utils/uploads.ts`. It was split out of `formatters.property.spec.ts` because the accepted MIME types come from the generated contract `@api/upload-types`, which only exists in builds whose modules upload files (hence the `// requires-module: notes` header).

## Key elements
- `RUN` — shared fast-check options: fixed seed `20_260_808` and `endOnFailure: true`, so failures reproduce.
- `makeFile(type, size)` — builds a stub `File` exposing only `type` and `size`, via `asStub<File>`.
- Test: `isAcceptedImageType` returns true iff the (arbitrary string) type is in `ACCEPTED_UPLOAD_TYPES`.
- Test: `isAcceptedImageType` is case-sensitive. The uppercased form of any accepted type is rejected.
- Test: `isWithinUploadSizeLimit` is inclusive, i.e. true iff `size <= MAX_UPLOAD_BYTES`, for arbitrary natural-number sizes.

## Relationships
- `tests/support/stub.ts` provides `asStub`, used to fake `File` objects without a real `File`.
- Under test: `isAcceptedImageType`, `isWithinUploadSizeLimit` and `MAX_UPLOAD_BYTES` from `@/infrastructure/utils/uploads`.
- Reads `ACCEPTED_UPLOAD_TYPES` from `@api/upload-types` (generated contract).

## Notes
- Case-sensitivity is intentional. The backend's `fileFilter` compares verbatim, so lowercasing client-side would accept files the server rejects.
- The exact boundary (`MAX_UPLOAD_BYTES` and one byte over) is deliberately not tested here. It is already an example in `uploads.spec.ts`, because `fc.nat()` would only hit that value by luck.
- Convention: a found counterexample becomes an ordinary example case.
