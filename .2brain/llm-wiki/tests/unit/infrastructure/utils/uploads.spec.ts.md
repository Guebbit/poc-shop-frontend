---
source: tests/unit/infrastructure/utils/uploads.spec.ts
<<<<<<< HEAD
generated_at: 2026-12-14T14:52:22.214920+00:00
=======
source_sha256: 6eb8b34fa12aabee3c91511294a3c7ff5697a745a9c51600b9e027fd3fe146d0
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-19T06:41:35.567144+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# tests/unit/infrastructure/utils/uploads.spec.ts

## Purpose
<<<<<<< HEAD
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
=======
Vitest unit tests for the client-side image upload rules in `src/infrastructure/utils/uploads.ts`. The limits there are a hand-maintained copy of the backend's (`<paired-backend>/storage.ts`), so nothing generated would flag drift. These tests pin the rule's shape: which MIME types pass and exactly where the size boundary sits. They deliberately do not assert that a rejected file is unsafe, because the backend gates every upload regardless and security does not live in the browser.

## Key elements
- **`setLocale(locale)`**: helper that calls `loadLocale` and then waits for `nextTick`.
- **`fileOfSize(bytes, type = 'image/png')`**: helper that builds a `File` of an exact byte length without a real image. The rules only read `type` and `size`.
- **`messagesOf(value)`**: helper that returns the issue messages from `imageUploadSchema.safeParse`, or `[]` on success.
- **`accepted types` suite**:
  - Every entry in `ACCEPTED_UPLOAD_TYPES` (from `@api/upload-types`) is accepted.
  - `image/gif`, `image/svg+xml`, `application/pdf`, `text/plain` and the empty string are rejected.
  - `image/jpg` is rejected, though the backend tolerates it. `image/jpeg` is accepted.
  - `ACCEPTED_IMAGE_ACCEPT_ATTRIBUTE` split on `,` equals `ACCEPTED_UPLOAD_TYPES`.
- **`size limit` suite**:
  - A file of exactly `MAX_UPLOAD_BYTES` passes, and one byte more fails. This matches multer's `limits.fileSize`, which rejects only files that exceed the limit.
  - An empty file passes. Rejecting it is left to the backend.
- **`imageUploadSchema` suite**:
  - A valid image passes, and `undefined` passes (the field is optional on all four forms).
  - A wrong-type file yields only the `image-upload-form.wrong-type` message.
  - An oversized file yields only `image-upload-form.size-exceeded`, with `{size}` replaced by `MAX_UPLOAD_SIZE_LABEL`.
  - A non-file value, such as a string path, fails.
  - The same schema object returns English, then Italian, messages after the locale switches.

## Relationships
- The dependency graph lists no neighbors for this file. It is a standalone spec whose imports resolve through path aliases (`@api/upload-types`, `@/i18n`) and the locale JSON files.

## Notes
- The first line is `// requires-module: notes`, which marks a module dependency for this spec.
- The schema suite sets the locale to `en` in `beforeAll` and resets it in `afterEach`, so the Italian test does not leak into others.
- The schema is a single module-scope object that is never rebuilt. The locale test checks that its messages follow the active locale lazily.
- Expected messages are read from the English and Italian locale JSON files, not hard-coded, so wording changes do not break the tests. Key renames will.
- The `undefined` argument in the "nothing picked" test is intentional.
>>>>>>> core
