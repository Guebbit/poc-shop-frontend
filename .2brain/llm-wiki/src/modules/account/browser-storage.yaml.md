---
source: src/modules/account/browser-storage.yaml
source_sha256: 93917e10febae281d39be8760d1b7ba14ab705b2e73ef97f53b2b5aab846e15a
context_sha256: d497b6f1149fa037c4274aa2fe578107a8ca27b355ad01489452548c89775db3
generated_at: 2026-12-14T10:07:32.512756+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/browser-storage.yaml

## Purpose
Declares what the account module stores in a visitor's browser (cookies and similar). Its entries are merged with the shell's rows by `npm run regenerate`. The format is documented in `shared/rules/browser-storage.yaml`.

## Key elements
- `items` – top-level map of storage entries, keyed by identifier.
- `items.rememberMe` – the only entry currently defined:
  - `name: rememberMe`
  - `setter: frontend` (set by frontend code)
  - `kind: cookie`
  - `necessity: necessary`
  - `group: sign-in`

## Relationships
- `shared/rules/browser-storage.yaml` – the file's header comment points to it as the description of the format. The fields used here (`name`, `setter`, `kind`, `necessity`, `group`) follow that format.
- The shell's rows – the header comment says this file is joined with them by `npm run regenerate`.

## Notes
- The map key and the `name` field are both `rememberMe`. They are presumably meant to match.
- The comment says the output is produced by `npm run regenerate`, so consumers of the merged result depend on that script being re-run after edits.
