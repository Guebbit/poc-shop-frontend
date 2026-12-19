---
source: tests/unit/infrastructure/http/download.spec.ts
generated_at: 2026-12-19T12:19:08.342802+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/infrastructure/http/download.spec.ts

## Purpose
Vitest unit tests for `src/infrastructure/http/download.ts`. They pin down the contract that a server-named download becomes a `File` carrying the server's filename, while an unnamed one stays a plain `Blob` that cannot be saved. Call sites therefore save `file.name` instead of inventing a name.

## Key elements
- **`vi.mock('@guebbit/js-toolkit')`**: keeps the real module but replaces `downloadBlob` with a `vi.fn()`. jsdom can't save through a throwaway link, so the tests only check what `downloadBlob` receives.
- **`answered(data, disposition?)`**: helper that builds a stubbed `AxiosResponse` with `data` and a `content-disposition` header (an empty `headers` object when none is given).
- **`beforeEach`**: calls `vi.clearAllMocks()`.
- **`describe('onDownloadResponse')`**:
  - A named blob becomes a `File` with the same name, bytes and MIME type.
  - An RFC 8187 `filename*` (e.g. `caff%C3%A8.csv` → `caffè.csv`) is preferred over the plain `filename` fallback.
  - A blob with no header is returned unchanged (same reference).
  - A malformed header (`filename="`) leaves the blob untouched instead of failing the download.
  - A non-Blob (JSON) body is left untouched even when the header is present.
- **`describe('saveDownload')`**:
  - A `File` is passed to `downloadBlob(file, file.name)` exactly once.
  - A plain `Blob` throws a `TypeError` and `downloadBlob` is not called.

## Relationships
- Imports `asStub` from `tests/support/stub.ts` to cast the partial response object to `AxiosResponse` in the `answered` helper.
- Tests `onDownloadResponse` and `saveDownload` from `src/infrastructure/http/download.ts` (imported via the `@/` alias), and mocks `downloadBlob` from `@guebbit/js-toolkit`.
