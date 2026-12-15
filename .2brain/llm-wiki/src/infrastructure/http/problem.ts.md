---
source: src/infrastructure/http/problem.ts
generated_at: 2026-12-14T09:58:57.256437+00:00
model: claude-code:claude-sonnet-5-5
---

# src/infrastructure/http/problem.ts

## Purpose
Builds RFC 9457-style problem documents on the client for failures where no server problem was returned (dropped connection, bare proxy error, contract-breaking response). It also reads problem bodies that axios delivered as text or Blob. This lets every downstream catch handle a single error shape.

## Key elements
- `syntheticProblem(status, title, code, message)`: returns a `Problem` with `type: 'about:blank'`, the given `status` and `title`, `detail` set to `message`, and exactly one `errors` item `{ code, message }`. Use `status` `0` when nothing answered at all.
- `readProblemBody(response)`: takes `{ data, headers }` from a failed axios response and returns a `Promise<unknown>`.
  - If `content-type` is not a string starting with `application/problem+json`, it resolves with `data` unchanged.
  - If `data` is a string, it resolves with the parsed JSON, falling back to the original string.
  - If `data` is a `Blob`, it reads `.text()` and parses it, falling back to the original Blob.
  - Any other `data` is returned as is.

## Relationships
- Neighbors `interceptors.ts`, `step-up.ts`, and `validate.ts` are in the same HTTP layer and are the likely consumers of these helpers. This page does not show how they use them.
- Imports `parseJsonSafe` from `@/infrastructure/utils/safe-storage.ts` and the `Problem` type from `@/types`; neither is one of the graph neighbors.

## Notes
- `errors` always has exactly one item, because the contract's `errors` is never empty.
- `title` is English, matching the API's.
- `readProblemBody` exists because `responseType: 'blob'` and `'text'` (for example the orders CSV export) skip axios's JSON parse, so a refusal's `errors` would otherwise go unread.
- Only the media type decides whether to parse, so a file's bytes are never parsed.
- A failed parse leaves the raw string or Blob in place rather than throwing.
