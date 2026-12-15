---
source: scripts/eslint/index.ts
source_sha256: bd6f025c57124b79c02d0cdd8f0d2af4a09013c70b0bf6eb79d0a6da4af0342b
context_sha256: a34e20366c89cac4b51c4a057163e6b79d6f1451b07b2fec7de4d29b2e5478c2
generated_at: 2026-12-14T09:40:56.779767+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/eslint/index.ts

## Purpose
Entry point for the project-local ESLint plugin that enforces this repo's design-system conventions. It gathers the individual rule implementations into a single rule table. The rules live in the repo rather than in a published plugin because they encode conventions specific to this repo and have only one consumer.

## Key elements
- **Default export**: an object mapping rule names, as used in `eslint.config.ts`, to rule implementations.
- **Registered rules** (each imported from a same-named file in this directory):
  - `comment-links`
  - `field-autofill`
  - `img-dimensions`
  - `max-depth-through-closures`
  - `mobile-strategy`
  - `navigation-is-a-link`
  - `no-hover-only`
  - `no-number-input`
  - `submit-button`
  - `template-directive-description`
  - `theme-token`

## Relationships
- Imports and re-exports, as a rule table, each of the eleven rule modules in `scripts/eslint/` listed above.
- `eslint.config.ts` is the consumer. The comment says the rule names in the table are the ones used there.
- The header comment says each rule is unit-tested with `RuleTester` under `tests/unit/scripts/eslint/`.

## Notes
- The layout is one file per rule, so each rule can be tested on its own.
- To add a rule, create its file, import it here, and add an entry to the table.
- The header comment says the paired backend keeps the same layout in its own `scripts/eslint/`.
