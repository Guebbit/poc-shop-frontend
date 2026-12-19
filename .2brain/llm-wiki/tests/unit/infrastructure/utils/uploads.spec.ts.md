---
source: tests/unit/infrastructure/utils/uploads.spec.ts
source_sha256: 6eb8b34fa12aabee3c91511294a3c7ff5697a745a9c51600b9e027fd3fe146d0
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-19T12:24:05.076221+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/infrastructure/utils/uploads.spec.ts

## Purpose
Vitest unit tests for the client-side image upload rules in `src/infrastructure/utils/uploads.ts`. The limits there are a hand-maintained copy of the backend's (`<paired-backend>/storage.ts`), so nothing generated would flag a drift. These tests pin the rule's shape: which MIME types pass and exactly where the size boundary sits. They deliberately do not assert that a rejected file is unsafe, because the backend gates every upload regardless.

## Key elements
- **`setLocale(locale)`**: helper that calls `loadLocale` and then waits for `nextTick`.
- **`fileOfSize(bytes, type = 'image/png')`**: helper that builds a `File` of an exact byte length from a `Uint8Array`, with no real image. The rules only read `type` and `size`.
- **`messagesOf(value)`**: helper that returns the issue messages from `imageUploadSchema.safeParse`, or `[]` if there are none.
- **`accepted types` suite**:
  - Every entry of `ACCEPTED_UPLOAD_TYPES` (imported from `@api/upload-types`) is accepted.
  - `image/gif`, `image/svg+xml`, `application/pdf`, `text/plain` and `''` are rejected.
  - `image/jpg` is rejected even though the backend tolerates it, while `image/jpeg` is accepted.
  - `ACCEPTED_IMAGE_ACCEPT_ATTRIBUTE`, split on commas, equals `ACCEPTED_UPLOAD_TYPES`.
- **`size limit` suite**:
  - A file of exactly `MAX_UPLOAD_BYTES` is accepted and one byte more is rejected. This mirrors multer's `limits.fileSize`, which rejects only what exceeds the limit.
  - An empty file is accepted. The test calls that the backend's concern.
- **`imageUploadSchema` suite**:
  - A valid image passes.
  - `undefined` passes, because the field is optional on all four forms.
  - A wrong-type file fails with the `image-upload-form.wrong-type` message.
  - An oversized file fails with the `size-exceeded` message, with `{size}` replaced by `MAX_UPLOAD_SIZE_LABEL`.
  - A non-file value, such as a string path, fails.
  - The same schema object yields English and then Italian messages when the locale changes.

## Relationships
- The graph lists no tracked neighbors for this file.
- Imports the upload helpers and constants from the module under test: `isAcceptedImageType`, `isWithinUploadSizeLimit`, `imageUploadSchema`, `MAX_UPLOAD_BYTES`, `MAX_UPLOAD_SIZE_LABEL` and `ACCEPTED_IMAGE_ACCEPT_ATTRIBUTE`.
- Reads the accepted types from the `@api/upload-types` contract (`ACCEPTED_UPLOAD_TYPES`).
- Uses `loadLocale` from `@/i18n` and the English and Italian locale message catalogs to compute the expected validation messages.
- The file header declares `// requires-module: notes`.

## Notes
- `beforeAll` and `afterEach` reset the locale to `en`, so the Italian test does not leak into others.
- The expected messages come from the locale JSON files, not hard-coded strings. Changing the wording therefore does not break the tests, but removing or renaming a key does.
- The `size-exceeded` template is filled with a replacer function (`() => MAX_UPLOAD_SIZE_LABEL`), which avoids `$` pattern interpretation in `String.replace`.
- The locale test follows the thunk-schema convention that every schema in this app keeps: one module-scope schema object parsed in two languages, with nothing rebuilt in between.
