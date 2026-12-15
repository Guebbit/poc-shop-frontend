---
source: shared/rules/schemas/copy-terms.generated.schema.json
source_sha256: ab412f5a3dd687beb29f7b995ecc552112941d9253138a898b239c531b08ffbf
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T09:48:55.567410+00:00
model: claude-code:claude-sonnet-5-5
---

# shared/rules/schemas/copy-terms.generated.schema.json

## Purpose
A JSON Schema (draft 2020-12) describing the shape of a generated "copy terms" data file: a lookup of lowercase term-to-term mappings grouped by two-letter language code. The `.generated` name suggests it is produced by tooling rather than hand-edited, but the file itself doesn't say how it is produced.

## Key elements
- **Root object**: requires a single `terms` property; `additionalProperties: false` rejects any other top-level keys.
- **`terms` keys**: must match `^[a-z]{2}$` (two lowercase letters, e.g. a language code).
- **Per-language value**: an object mapping source term to replacement term.
  - Keys must match `^[a-z]+(?: [a-z]+)*$`.
  - Values must be strings matching the same pattern.

## Relationships
No graph neighbors. Nothing in the file references other schemas or files.

## Notes
- The term pattern allows only lowercase `a-z` words separated by single spaces. Digits, uppercase letters, punctuation, accents, hyphens, and leading, trailing or double spaces are all rejected. Non-Latin or accented languages therefore cannot be represented.
- Language codes are limited to exactly two lowercase letters. Region-tagged codes such as `en-US` fail validation.
- The per-language objects have no `required` entries, so an empty language object or an empty `terms` object is valid.
