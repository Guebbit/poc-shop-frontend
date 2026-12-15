---
source: eslint.config.ts
source_sha256: 980fab762721a2e6ce14f67b8fa81ace9ba7b32fa6948eaaf5276d8ce8255192
context_sha256: 78d5a3672e6c8ac7be98c4eee475948ed14018f2282bdefb00db3102475fdbdc
generated_at: 2026-12-14T09:24:16.533893+00:00
model: claude-code:claude-sonnet-5-5
---

# eslint.config.ts

## Purpose
The repository's ESLint flat config for a Vue + TypeScript frontend. It composes the standard plugins (JS, TypeScript, Vue, accessibility, Vitest, Cypress, JSDoc, unicorn, regexp, stylistic, eslint-comments) with project-local rules and a module-boundary model built on `eslint-plugin-boundaries`. Module and tier data is read from the module manifests (via `scripts/module-manifest.ts`) rather than hard-coded, so adding a domain doesn't require editing this file.

## Key elements
- **`OWNING_BODY`, `LAYOUT_LEVEL`, `LAYOUT_DECLARATION`, `LAYOUT_STATEMENT`, `LAYOUT_OVERLOAD`**: AST selector strings for a blank-line layout rule. They target statements at file top level and directly inside composable (`useX`) or `defineStore` setup bodies. Function overload signatures are exempt from the blank-line requirement. The code comments point to a code-layout section of the project's code-comments documentation.
- **`localPlugin`**: `{ rules: localRules }`, one shared object so every block that uses `local/*` registers the same plugin. Flat config rejects two different objects under one plugin key.
- **`shopModuleNames`**: the modules tagged as the `shop` tier, computed once from `moduleTiers`.
- **`assertAcyclicModuleEdges(moduleDependsOn)`**: called at load time, so a dependency cycle between modules fails every lint run.
- **`moduleDependencyPolicies`**: per-module `boundaries/dependencies` policies, one set for each folder in `moduleFolderNames`.
  - A module may import only the `index.ts` of the siblings in its `dependsOn`.
  - A module's `spec` files may also reach those siblings' `tests/**`.
  - A `core` module is disallowed from importing any `shop` module, with a custom message.
  - `dependsOn` entries with no matching frontend folder are filtered out.
- **`boundariesElements`**: folder-based tier descriptors (`domain`, `module`, `kernel`, `ui`, `infrastructure`, `i18n`, `app`, `types`). All use `partialMatch: false`, and `module` and `domain` capture the module name.
- **`boundariesFiles`**: individually named files classified by category (`composition-root`, `registry`, `ambient`, `spec`, `infra-app-state`).
- **`layerDependencyPolicies`**: the tier-ladder policies for `boundaries/dependencies`.
  - The ladder runs `i18n → infrastructure → ui → kernel → modules(+domain) → app`.
  - External npm packages and `types` are allowed everywhere.
  - `i18n` may reach only itself.
  - `infrastructure` may reach `infrastructure` and `i18n`.
  - `ui` may reach `infrastructure` but not the `session.ts` and `observability` files.
- Imported config pieces: `ALL_SPEC_GLOBS`, `DESIGN_POLICY`, `designLintConfig`, `uiGuidelinesConfig`, `bannedGluedTranslations`, `bannedLayoutReads`. Their use falls in the part of the file not shown here.

## Relationships
- `scripts/module-manifest.ts` supplies `moduleFolderNames`, `moduleDependsOn`, `moduleTiers` and `assertAcyclicModuleEdges`. These drive the module policies and the cycle check.
- `scripts/eslint/index.ts` supplies the local rules, wrapped as `localPlugin`.
- `scripts/eslint/design-config.ts` supplies `designLintConfig`.
- `scripts/design-policy.ts` supplies `DESIGN_POLICY`.
- `scripts/eslint/ui-guidelines-config.ts` supplies `uiGuidelinesConfig`, `bannedGluedTranslations` and `bannedLayoutReads`.
- `scripts/e2e/cypress-spec-globs.ts` supplies `ALL_SPEC_GLOBS`, the Cypress spec file globs.

## Notes
- **Order matters in two places.**
  - `boundariesElements`: the first matching descriptor wins, so `domain` must come before `module`.
  - `layerDependencyPolicies`: with `default: 'disallow'`, the last matching policy wins, so narrower entries must follow broader ones.
- `boundariesFiles` is deliberately a list of named files, not wildcards. `boundaries/no-unknown-files` relies on new files needing explicit classification.
- `dependsOn` values are backend module names. Some, such as `addresses`, `audit-logs` and `invoicing`, have no frontend folder and are dropped.
- Imports that resolve outside `src/` (`@api`, `contracts/`, `tests/support/`) match no element, so the boundaries rule does not see them.
- `app` is unreachable from every other tier, including modules. The comments cite `src/kernel/route-link.ts` as existing because of this.
