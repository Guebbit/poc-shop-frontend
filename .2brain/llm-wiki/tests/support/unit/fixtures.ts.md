---
source: tests/support/unit/fixtures.ts
generated_at: 2026-12-19T12:12:14.033468+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/support/unit/fixtures.ts

## Purpose
Provides a typed factory for the one contract shape the shell's own unit specs build: `aProblem`, the problem details (RFC 9457) that a failed call rejects with. It is typed against the generated `Problem`, so a member the contract adds or requires causes a compile error here instead of silent drift.

## Key elements
- `aProblem(status, errors, detail?)`: returns a `Problem` with `type: 'about:blank'`, a `title`, the given `status`, `detail`, and `errors`.
  - `title` comes from `CURRENT_TITLES`, then Node's `STATUS_CODES`, then `'Error'`.
  - `detail` defaults to the first error's `message`, or `''` if there are no errors.
- `ProblemItem` (internal type): `ErrorItem & { field?: string }`. `field` is the key that `onResponseReject` lifts for forms.
- `CURRENT_TITLES` (internal): overrides for 413 (`Content Too Large`) and 422 (`Unprocessable Content`). Node's `STATUS_CODES` still uses the older spellings for these.

## Relationships
- Imports `ErrorItem` and `Problem` types from `@types`, and `STATUS_CODES` from `node:http`.
- The account module specs listed as neighbors (`credential`, `login-antibot`, `password-reset-*`, `profile-*`, `session-refresh`, `two-factor-*`, `account-export-download-view`, `link-token-confirm-card`) are its consumers. They use it to build rejection values for failed calls.
- Module-owned entity fixtures (`anAccount`, `aUser`, `aTask`, …) are not here. They live in sibling `fixtures-<module>.ts` files.

## Notes
- `Problem` has no response schema in the generated contract schemas (`schemas.zod.ts`). Unlike the module fixtures, `aProblem` is typed on the generated type but not parsed through the contract.
- The module fixtures parse what they build through the generated response schema. Each carries a `requires-module` header, so stripping a module removes its fixture too.
- This file is a fork of the paired backend's `body-of.ts` test helper. It is not kept in sync with it.
