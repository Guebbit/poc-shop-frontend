---
source: src/infrastructure/http/problem.ts
generated_at: 2026-12-19T11:02:50.517402+00:00
model: claude-code:claude-sonnet-5-5
---

# src/infrastructure/http/problem.ts

## Purpose
Builds RFC 9457 problem documents on the client for failures where the server returned no problem of its own (dropped connection, bare proxy error, contract-breaking response). It also reads a problem body that axios delivered as text or a Blob. Everything downstream can therefore handle a single error shape.

## Key elements
- `syntheticProblem(status, title, code, message)`: returns a `Problem` with `type: 'about:blank'` and the given `status` and `title`. `detail` is set to `message`, and `errors` holds exactly one `{ code, message }` item, since the contract's `errors` is never empty. Use `status` `0` when nothing answered.
- `readProblemBody(response)`: takes `{ data, headers }` from a failed axios response and returns a `Promise<unknown>`.
  - If `content-type` is a string starting with `application/problem+json` and `data` is a string, it parses it with `parseJsonSafe`.
  - If `data` is a `Blob` under the same content type, it reads `data.text()` and then parses it.
  - In every other case, including a non-problem content type, it resolves with `data` unchanged.

## Relationships
- Depends on `parseJsonSafe` (from `@/infrastructure/utils/safe-storage.ts`) and the `Problem` type (from `@/types`).
- The neighbors `interceptors.ts`, `step-up.ts` and `validate.ts` are in the same HTTP layer and are its likely consumers. This file's content doesn't show how any of them use it.

## Notes
- Blob and text bodies occur with `responseType: 'blob'` or `'text'`, such as file downloads and the orders CSV export. axios skips its JSON parse for these, so without this reader the refusal's `errors` would go unread.
- Detection relies only on the media type. A file download is never parsed, because the API sends files under other content types.
- If parsing fails, `parseJsonSafe` returns a nullish value and the original `data` (the string or the Blob) is returned instead of throwing.
- `title` is English, like the API's, while `message` is the user-facing sentence.
