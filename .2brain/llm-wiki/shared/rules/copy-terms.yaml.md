---
source: shared/rules/copy-terms.yaml
source_sha256: 9f828352c522a3a0f7f1f0e41b9c07cbf5832f2d2f709a960ec3e8871ea17f37
context_sha256: b71d13babe59715a1a843cb682f92342891efadf27dc8275feb259ce0c6b3147
generated_at: 2026-12-19T10:57:41.682896+00:00
model: claude-code:claude-sonnet-5-5
---

# shared/rules/copy-terms.yaml

## Purpose
A YAML list of words the interface copy must not use, each mapped to the preferred replacement, grouped per locale (`en`, `it`). It keeps UI wording consistent. For example, it prefers device-agnostic verbs and a single verb for sign-in. Per the file header, `tests/cross-cutting/copy-style.spec.ts` checks every locale file against this list.

## Key elements
- `terms` — top-level map keyed by locale code.
- `terms.en` — `click` → `select`, `tap` → `select`, `log in` → `sign in`.
- `terms.it` — `clicca` → `seleziona`, `cliccare` → `selezionare`, `tocca` → `seleziona`.
- Comments above entries give the reason for each rule. The header asks for this so editors can tell a house term from a taste.

## Relationships
- `src/modules/cart/copy-terms.yaml` has the same file name, so it is presumably a module-level counterpart to this shared list. The file content doesn't show how the two are combined.
- `scripts/audit/ui-guidelines/SKILL.md` and `scripts/audit/unused-locale-keys/SKILL.md` are audit skills linked to this file in the graph. The file content doesn't show how they use it.

## Notes
- The header names `tests/cross-cutting/copy-style.spec.ts` as the test that reads every locale file against this list.
- Matching is whole words only and case-insensitive.
- Keys are the banned terms and values are the replacements. A key can have several words, such as `log in`.
- Add a short comment explaining why when you add a term.
