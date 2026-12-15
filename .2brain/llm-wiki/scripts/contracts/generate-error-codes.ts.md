---
source: scripts/contracts/generate-error-codes.ts
source_sha256: 89c49eb8b40d191f413c2b9aff28cbd7897abcbd798fd785191df2431562c176
context_sha256: 3e329361d3f0c4b5be7e634db3ce9be5efc4b7f8ac1766f4d0dc9107669589aa
generated_at: 2026-12-14T09:30:07.912137+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/contracts/generate-error-codes.ts

## Purpose
A standalone `tsx` script that reads the `x-error-codes` extension from the bundled `openapi.yaml` and generates a TypeScript file at the path given by `--out`. The output contains an `ERROR_CODES` constants object and a derived `ErrorCode` union type. Call sites can then write `ERROR_CODES.CART_EMPTY` instead of retyping strings. The script is shared byte-identical between a pair of repos, and both read the same `openapi.yaml`.

## Key elements
- `ErrorCodeEntry` / `OpenApiDocument`: minimal types for the slice of the OpenAPI document that is read (`status` and `description` per code).
- `ROOT`, `INPUT`: the repo root, resolved via `import.meta.url` because the script runs as ESM, and the path to `openapi.yaml`.
- `OUTPUT`: the target path, taken from the required `--out` argument through `requiredPath('out', ROOT)`.
- `document` / `errorCodes`: the YAML parsed with `yaml`'s `parse`, then `x-error-codes`, which defaults to `{}` if absent.
- `codes`: the code names, sorted with `toSorted()` so the output is stable between runs.
- `renderRow(code)`: renders one property. A JSDoc line `/** <status> — <description> */` sits above `"CODE": "CODE",`. It falls back to status `0` and an empty description if the entry is missing.
- `output`: the full file text. It has a "Code generated ... DO NOT EDIT" header, `export const ERROR_CODES = {...} as const`, and `export type ErrorCode = (typeof ERROR_CODES)[keyof typeof ERROR_CODES]`.
- The script writes the file synchronously and logs `✓ Generated <path>`.

## Relationships
- `scripts/cli.ts`: supplies `requiredPath`, which this script uses to resolve the `--out` argument to an absolute path.

## Notes
- The output is deliberately a constants object, not a Zod `z.enum(...)`. `errors[].code` stays an unconstrained `string` in the contract (Zalando guideline #112), so adding a code is additive rather than breaking.
- `ErrorCode` is therefore not exhaustive at the type level. The compiler catches typos and removed codes at call sites, but nothing rejects a code the contract doesn't know about.
- The generated header says it is produced by `npm run gen:api`.
- The script runs top to bottom at import time and has no exported functions.
- The generated file is overwritten on each run. Don't edit it by hand.
