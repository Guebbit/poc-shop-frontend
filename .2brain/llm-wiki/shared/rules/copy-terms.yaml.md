---
source: shared/rules/copy-terms.yaml
source_sha256: 9f828352c522a3a0f7f1f0e41b9c07cbf5832f2d2f709a960ec3e8871ea17f37
context_sha256: f8c213c8fcf97f5d4346961efdd79f0687e819a4f6a31975386af5f179eb22bc
generated_at: 2026-12-14T09:48:46.193267+00:00
model: claude-code:claude-sonnet-5-5
---

# shared/rules/copy-terms.yaml

## Purpose
A shared list of words the interface copy must not use, each mapped to the preferred replacement, grouped per locale. It keeps UI wording consistent (device-agnostic verbs, one verb per action). Each entry carries a comment explaining why it is there, so editors can tell a house rule from a matter of taste.

## Key elements
- `terms`: top-level map, keyed by locale code (`en`, `it`).
- `terms.en`: `click` → `select`, `tap` → `select`, `log in` → `sign in`.
- `terms.it`: `clicca` → `seleziona`, `cliccare` → `selezionare`, `tocca` → `seleziona`.
- Per-entry comments give the rationale. Examples: the verb names the action rather than the device, and "sign in" is already used in 18 of 20 strings.

## Relationships
- `tests/cross-cutting/copy-style.spec.ts` reads every locale file against this list. Matching is whole-word and case-insensitive.
- `src/modules/cart/copy-terms.yaml` is a module-level file with the same name. The content provided here does not show how the two relate, so check that file before assuming any inheritance or override.

## Notes
- Because matching is whole-word, only the exact listed forms are caught. Inflections such as "clicking" or "clicked" need their own entries.
- When adding a term, include a comment saying why it is banned, following the existing convention.
