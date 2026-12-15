---
source: tests/unit/infrastructure/utils/uploads.spec.ts
generated_at: 2026-12-14T14:52:22.214920+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/infrastructure/utils/uploads.spec.ts

## Purpose
Vitest unit tests for the client-side upload limits in `src/infrastructure/utils/uploads.ts`. The limits are a hand-maintained copy of the backend's storage values, so nothing generated would reveal drift. These tests pin the rule's shape: which MIME types pass and exactly where the size boundary sits. They deliberately do not assert that rejected files are unsafe, because the backend gates every upload regardless and security does not live in the browser.

## Key elements
- `setLocale(locale)` — helper that calls `loadLocale` and waits for `nextTick`.
- `fileOfSize(bytes, type)` — helper that builds a `File` of an exact byte length (default type `image/png`) without a real image, since the rules only read `type` and `size`.
- `messagesOf(value)` — helper that returns the issue messages `imageUploadSchema.safeParse` produces for a value.
- `accepted types` suite:
  - Every entry in `ACCEPTED_UPLOAD_TYPES` passes `isAcceptedImageType`.
  - `image/gif`, `image/svg+xml`, `application/pdf`, `text/plain` and an empty type are rejected.
  - `image/jpg` is rejected, while `image/jpeg` is accepted.
  - `ACCEPTED_IMAGE_ACCEPT_ATTRIBUTE` split on `,` equals `ACCEPTED_UPLOAD_TYPES`.
- `size limit` suite:
  - `isWithinUploadSizeLimit` accepts exactly `MAX_UPLOAD_BYTES` and rejects `MAX_UPLOAD_BYTES + 1`.
  - An empty file is accepted.
- `imageUploadSchema` suite:
  - A valid image passes.
  - `undefined` passes (the field is optional).
  - A wrong type yields the `image-upload-form.wrong-type` message.
  - An oversized file yields `image-upload-form.size-exceeded`, with `{size}` replaced by `MAX_UPLOAD_SIZE_LABEL`.
  - A non-File value (a string path) fails.
  - Messages follow the active locale (`en`, then `it`) from the same schema object.

## Relationships
No graph neighbors are listed, so no dependency-graph interactions are recorded. From its imports, the file exercises the module `src/infrastructure/utils/uploads.ts` (the code under test) and uses the shared `ACCEPTED_UPLOAD_TYPES` list from `@api/upload-types`, `loadLocale` from `@/i18n`, and the English and Italian locale JSON files for expected message text.

## Notes
- The file starts with a `// requires-module: notes` marker.
- The size boundary is inclusive. This mirrors multer's `limits.fileSize`, which rejects only files that exceed the limit, so an off-by-one would reject a file the API accepts.
- An empty file passes client-side by design. The backend handles it.
- `image/jpg` is non-canonical. The backend merely tolerates it, and browsers report `image/jpeg` for `.jpg` files, so the picker does not accept it.
- The locale test relies on one module-scope schema being parsed in two languages without being rebuilt, following the thunk contract that the notes module's schemas also keep. `afterEach` resets the locale to `en`.
