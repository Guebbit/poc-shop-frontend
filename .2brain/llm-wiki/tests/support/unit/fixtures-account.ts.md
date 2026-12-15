---
source: tests/support/unit/fixtures-account.ts
source_sha256: 08f08883d703f3ad72dff876ca2f0e227ce3656b4f18e8210d36ff0a85c6c5b7
context_sha256: e4663531dff7dc31482909a1c685e70b739455b9ab2df0eee1f94511a34e98a2
generated_at: 2026-12-14T14:32:39.749408+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/support/unit/fixtures-account.ts

## Purpose
Provides a typed test-data factory for the `account` module's contract entity. The factory validates its output against the generated API schema, so a spec that overrides a field with a value the contract rejects fails at the factory instead of later in the test. The file belongs to the `account` module (`// requires-module: account`) and is deleted along with it.

## Key elements
- `anAccount(overrides: Partial<Account> = {}): Account` is the only export. It builds an account shaped like a `PATCH /account` response, with defaults `id: '1'`, `email: 'ada@example.com'` and `username: 'ada'`. Any `overrides` are spread on top of the defaults.
- The body is checked with `contractBody<Account>(UpdateAccountResponse, {...})`. `UpdateAccountResponse` comes from `@api/schemas`, and `Account` comes from `@types`.

## Relationships
- `tests/support/unit/orval-fixture-schema.ts` supplies `contractBody`, which does the schema parsing. This file only supplies the schema and the data.
- The three account specs, `auth-signup.spec.ts`, `credential.spec.ts` and `locale-preference.spec.ts` under `src/modules/account/tests/`, are the consumers. They call `anAccount` to build account values.

## Notes
- The returned value is the original object, not the parsed output. Parsing is used only for validation, so any schema transforms or defaults are not applied to the result.
- Only the fields a case cares about need to be overridden. The three defaults are the required fields.
