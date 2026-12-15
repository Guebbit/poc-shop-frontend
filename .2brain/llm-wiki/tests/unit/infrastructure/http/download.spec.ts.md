---
source: tests/unit/infrastructure/http/download.spec.ts
generated_at: 2026-12-14T14:44:39.815630+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/infrastructure/http/download.spec.ts

## Purpose
Vitest unit tests for the HTTP download module (`download.ts`, imported as `@/infrastructure/http/download.ts`). They pin down the rule that the server names every file it sends: a blob response with a named `Content-Disposition` becomes a `File` carrying that name, while anything unnamed stays a plain `Blob` that cannot be saved.

## Key elements
- **`vi.mock('@guebbit/js-toolkit')`**: keeps the real module but replaces `downloadBlob` with a `vi.fn()`. jsdom cannot save through a throwaway link, so the tests only check what `downloadBlob` receives.
- **`answered(data, disposition?)`**: helper that builds a stubbed `AxiosResponse` (via `asStub`) with `data` and a lowercase `content-disposition` header, or empty headers when no disposition is given.
- **`beforeEach`**: calls `vi.clearAllMocks()`.
- **`describe('onDownloadResponse')`**:
  - A named blob becomes a `File` with that name, and its bytes and MIME type are kept.
  - An RFC 8187 `filename*` (e.g. `caff%C3%A8.csv` → `caffè.csv`) wins over the plain `filename` fallback.
  - A blob with no header is returned unchanged (same reference).
  - A malformed header (`filename="`) leaves the blob alone instead of failing the download.
  - A non-blob (JSON) body is left untouched even if the header is present.
- **`describe('saveDownload')`**:
  - A `File` is passed to `downloadBlob(file, file.name)` exactly once.
  - A plain `Blob` throws `TypeError` and `downloadBlob` is not called, so no name is invented.

## Relationships
- Imports `asStub` from `tests/support/stub.ts` to cast partial objects to `AxiosResponse` when building fake responses.
- Exercises `onDownloadResponse` and `saveDownload` from the download module under test.
- Mocks `downloadBlob` from `@guebbit/js-toolkit`.

## Notes
- `onDownloadResponse` is tested as a function that takes a response and returns one. It is the shape of an axios success interceptor, but no interceptor registration is exercised here.
