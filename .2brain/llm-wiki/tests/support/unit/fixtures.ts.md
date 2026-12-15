---
source: tests/support/unit/fixtures.ts
generated_at: 2026-12-14T14:33:19.649070+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/support/unit/fixtures.ts

## Purpose
Typed test-data factory for the one contract shape the shell's own specs build: `aProblem`, the RFC 9457 problem details that a failed HTTP call rejects with. It is typed against the generated `Problem`, so a member the contract adds or requires becomes a compile error here instead of unnoticed drift.

## Key elements
- `aProblem(status, errors, detail?)`: returns a `Problem` with `type: 'about:blank'`, `status`, `errors`, and a `title` and `detail` derived as below.
  - `title` comes from `CURRENT_TITLES`, then Node's `STATUS_CODES`, then falls back to `'Error'`.
  - `detail` defaults to the first error's `message`, or `''` if there are no errors.
- `ProblemItem` (internal type): `ErrorItem & { field?: string }`. `field` is the key `onResponseReject` lifts for the forms.
- `CURRENT_TITLES` (internal): maps 413 to `Content Too Large` and 422 to `Unprocessable Content`. These are the current RFC 9110 names, which Node's `STATUS_CODES` still spells the older way.

## Relationships
- The account module specs listed as neighbors (`credential`, `profile-*`, `password-reset-*`, `two-factor-*`, `session-refresh`, `login-antibot`, `link-token-confirm-card`, `account-export-download-view`) import this file to build rejection values for failed calls.
- It imports the `ErrorItem` and `Problem` types from `@types` and `STATUS_CODES` from `node:http`.
- Module-owned entities (`anAccount`, `aUser`, `aTask`, …) live in `fixtures-<module>.ts` files beside this one, not here. Each parses its output through the generated response schema and carries a `requires-module` header, so a strip removes it with its module.

## Notes
- `Problem` has no response schema in the generated contract schemas, so `aProblem` is typed on the generated type but is not parsed through the contract.
- It is a fork of the paired backend's `body-of.ts` test helper and is not kept in step with it.
