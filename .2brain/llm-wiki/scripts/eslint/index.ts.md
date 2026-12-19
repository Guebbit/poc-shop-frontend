---
source: scripts/eslint/index.ts
source_sha256: bd6f025c57124b79c02d0cdd8f0d2af4a09013c70b0bf6eb79d0a6da4af0342b
context_sha256: b44acd5d909e83180128bf600322482e021457b563c820c8503104ce1d938573
generated_at: 2026-12-19T10:53:06.232905+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/eslint/index.ts

## Purpose
Entry point for the design system's project-local ESLint plugin. It imports each custom rule and exports them as a single rule table. The rules are specific to this repo's conventions and have one consumer, so they live here instead of in a published plugin.

## Key elements
- **Default export**: an object mapping rule names to rule implementations. The names are the ones used in `eslint.config.ts`. The rules are:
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
- Imports one named export per rule from the sibling files in `scripts/eslint/` (`comment-links.ts`, `field-autofill.ts`, `img-dimensions.ts`, `max-depth-through-closures.ts`, `mobile-strategy.ts`, `navigation-is-a-link.ts`, `no-hover-only.ts`, `no-number-input.ts`, `submit-button.ts`, `template-directive-description.ts`, `theme-token.ts`). Each file's export is the camelCase form of its rule name.
- `eslint.config.ts` refers to the rules by the keys in this table.
- `tests/unit/scripts/design-lint-config.spec.ts` is a neighbor in the dependency graph. The file content doesn't show how it uses this module.

## Notes
- The layout is one file per rule so each can be unit-tested with `RuleTester`. Per the header comment, those tests are in `tests/unit/scripts/eslint/`.
- The header comment says the paired backend uses the same layout in its own `scripts/eslint/`.
- To add a rule, create its file, import it here and add a key. The key becomes the rule name in the ESLint config.
