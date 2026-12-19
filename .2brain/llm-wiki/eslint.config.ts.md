---
source: eslint.config.ts
source_sha256: 2e32d8b5d1be89e69c172cf6d587c1303dcecd11f60db1c07f0940b841b279c3
context_sha256: 78d5a3672e6c8ac7be98c4eee475948ed14018f2282bdefb00db3102475fdbdc
generated_at: 2026-12-19T10:44:11.671552+00:00
model: claude-code:claude-sonnet-5-5
---

# eslint.config.ts

## Purpose
The repository's ESLint flat config. It composes the third-party plugin presets (Vue, TypeScript, a11y, Vitest, Cypress, JSDoc, Unicorn, RegExp, Stylistic, eslint-comments) with project-local rules and policy configs. It also derives the frontend module-boundary rules from per-module metadata (the `tier:` tags and `dependsOn` lists read through `scripts/module-manifest.ts`), so adding a domain doesn't mean editing this file. The visible portion covers the layout selectors and the `eslint-plugin-boundaries` setup. The rest of the config is not shown.

## Key elements
- **`OWNING_BODY`, `LAYOUT_LEVEL`, `LAYOUT_DECLARATION`, `LAYOUT_STATEMENT`, `LAYOUT_OVERLOAD`**: AST selector strings for the blank-line-between-declarations rule. They apply at file top level and inside composable (`useX`) or `defineStore` setup bodies, and exempt function overload signatures. They are scoped by selector because `padding-line-between-statements` would otherwise apply inside every block. Their comments point to a code-layout section in the project's code-comments docs.
- **`localPlugin`**: `{ rules: localRules }`, one shared object for the `local/*` rules. Flat config rejects two different objects registered under the same plugin key.
- **`shopModuleNames`**: the modules tagged `tier:shop` in `moduleTiers`.
- **`assertAcyclicModuleEdges(moduleDependsOn)`**: called at load time, so a dependency cycle fails every `npm run lint`.
- **`moduleDependencyPolicies`**: per-module `boundaries/dependencies` policies, built from `moduleFolderNames`:
  - A module may import only the `index.ts` of its `dependsOn` siblings.
  - A module's `spec` files may also import those siblings' `tests/**`.
  - A `core` module is disallowed from importing any `shop` module.
  - `dependsOn` entries with no matching frontend folder (backend-only names such as `addresses`, `audit-logs`, `invoicing`) are filtered out.
- **`boundariesElements`**: folder-based element descriptors for `domain`, `module`, `kernel`, `ui`, `infrastructure`, `i18n`, `app` and `types`. The first match wins, so `domain` comes before `module`. `partialMatch: false` anchors each pattern at the repo root.
- **`boundariesFiles`**: individually named files with a category (`composition-root`, `registry`, `ambient`, `spec`, `infra-app-state`). They are deliberately not wildcards, so `boundaries/no-unknown-files` forces new files to be classified.
- **`layerDependencyPolicies`**: the tier ladder for `boundaries/dependencies`. External npm packages and `types` are allowed everywhere. `i18n` may reach only itself, and `infrastructure` may reach `infrastructure` and `i18n`. `ui` is then allowed `infrastructure` in general and refused `session.ts` and `observability`. The visible part ends partway through this array.

## Relationships
- `scripts/module-manifest.ts` supplies `assertAcyclicModuleEdges`, `moduleDependsOn`, `moduleFolderNames` and `moduleTiers`. These drive the module boundary policies and the shop/core rule. Its `dependsOn` values are backend module names.
- `scripts/eslint/index.ts` supplies `localRules`, registered as the `local` plugin.
- `scripts/eslint/design-config.ts` supplies `designLintConfig`, and `scripts/design-policy.ts` supplies `DESIGN_POLICY`. Both are imported here.
- `scripts/eslint/ui-guidelines-config.ts` supplies `uiGuidelinesConfig`, `bannedGluedTranslations` and `bannedLayoutReads`.
- `scripts/e2e/cypress-spec-globs.ts` supplies `ALL_SPEC_GLOBS`. It is presumably used to target the Cypress plugin config, though that usage is outside the visible portion.

## Notes
- Policy order matters. The last matching `boundaries/dependencies` policy wins, and the rule uses `default: 'disallow'`, so each policy opens one edge. Later, narrower entries override earlier broader ones.
- The ladder is `i18n → infrastructure → ui → kernel → modules(+domain) → app`. Nothing may import `app`, and `src/kernel/route-link.ts` exists because of that gap.
- Imports that resolve outside `src/` (`@api`, `contracts/`, `tests/support/`) match no element, so this rule doesn't see them.
- A comment says the ladder is documented in `docs/understand/layers.md`.
