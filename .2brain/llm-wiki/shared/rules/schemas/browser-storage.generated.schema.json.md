---
source: shared/rules/schemas/browser-storage.generated.schema.json
source_sha256: 69e745ce66e6c11772891fceda5629dba81c7f8739618d625861f64aee79f053
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T09:48:51.243668+00:00
model: claude-code:claude-sonnet-5-5
---

# shared/rules/schemas/browser-storage.generated.schema.json

## Purpose
A generated JSON Schema (draft 2020-12) that validates a registry of browser storage entries (cookies, `localStorage`, `sessionStorage`). Each entry describes who sets it, what kind it is, and whether it is necessary or consent-gated. The "generated" name suggests it is produced by tooling rather than hand-edited.

## Key elements
- **Root object**: requires a single `items` property. No other root properties are allowed (`additionalProperties: false`).
- **`items`**: a map of entries. Keys must match `^[a-z][\dA-Za-z]*$` (camelCase-style identifiers starting with a lowercase letter).
- **Entry fields** (all required except `when`; no extra fields allowed):
  - `name`: non-empty string.
  - `setter`: `"frontend"` or `"library"`.
  - `kind`: `"cookie"`, `"localStorage"`, or `"sessionStorage"`.
  - `necessity`: `"necessary"` or `"consent"`.
  - `group`: `"sign-in"`, `"choices"`, `"cart"`, or `"consent"`.
  - `when` (optional): `"analytics"` or `"faro"`.

## Relationships
No graph neighbors. The file declares no references to other files.

## Notes
- Because the file is generated, edit its source rather than the file itself. The source is not identified here.
- The key (the `items` property name) and the `name` field are separate. The key is restricted by the regex, while `name` only needs to be non-empty. This leaves room for storage names that don't fit the key pattern.
- `when` is the only optional entry field. Its two allowed values are `analytics` and `faro`.
