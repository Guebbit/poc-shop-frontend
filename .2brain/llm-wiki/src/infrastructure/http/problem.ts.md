---
source: src/infrastructure/http/problem.ts
<<<<<<< HEAD
generated_at: 2026-12-14T09:58:57.256437+00:00
=======
generated_at: 2026-12-19T06:09:06.646511+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# src/infrastructure/http/problem.ts

## Purpose
<<<<<<< HEAD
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
=======
Builds and reads RFC 9457 problem-detail documents on the client side. It covers failures where the server never returned a problem body, such as a dropped connection, a bare proxy error, or a contract-breaking response. It gives downstream catch code a single error shape. It also parses problem bodies that axios delivered as text or a Blob.

## Key elements
- `syntheticProblem(status, title, code, message)` returns a `Problem` with `type: 'about:blank'`. `message` becomes both `detail` and the message of the single `errors` item (`{ code, message }`). Use `status` `0` when nothing answered. `title` is the English status phrase.
- `readProblemBody(response)` takes `{ data, headers }` and returns a `Promise<unknown>`.
  - If `content-type` is not a string starting with `application/problem+json`, it resolves to `data` unchanged.
  - If `data` is a string, it resolves to the parsed JSON, or to the original string when parsing fails.
  - If `data` is a `Blob`, it reads `.text()` and resolves to the parsed JSON, or to the original Blob when parsing fails.
  - Any other `data` is returned as is.

## Relationships
- Imports `parseJsonSafe` from `@/infrastructure/utils/safe-storage.ts` for non-throwing parsing. This is a utility outside the HTTP neighbors.
- Imports the `Problem` type from `@/types`.
- The neighbors `interceptors.ts`, `step-up.ts` and `validate.ts` are listed as related through the dependency graph. This file's content doesn't show how they call it.

## Notes
- Every synthetic problem has exactly one `errors` item, because the API contract's `errors` is never empty.
- Only the `application/problem+json` media type triggers parsing, so a file download's bytes are never parsed. This matters for `responseType: 'blob'` or `'text'` requests, such as the orders CSV export, which skip axios's own JSON parse.
- Parse failures fall back to the raw value instead of throwing.
>>>>>>> core
