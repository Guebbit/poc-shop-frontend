---
source: eslint.config.ts
source_sha256: 2e32d8b5d1be89e69c172cf6d587c1303dcecd11f60db1c07f0940b841b279c3
context_sha256: 78d5a3672e6c8ac7be98c4eee475948ed14018f2282bdefb00db3102475fdbdc
<<<<<<< HEAD
generated_at: 2026-12-14T09:24:16.533893+00:00
=======
generated_at: 2026-12-19T05:57:26.346502+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# eslint.config.ts

## Purpose
<<<<<<< HEAD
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
=======
The flat ESLint configuration for the frontend. It combines the standard plugins (Vue, TypeScript, Vitest, Cypress, a11y, JSDoc, unicorn, regexp, stylistic) with this repo's own rules. Its main job is enforcing architectural boundaries between `src/` tiers and between feature modules, using `eslint-plugin-boundaries`. Those boundaries are computed from the module manifest, so adding a module doesn't require editing this file.

## Key elements
- **`OWNING_BODY`, `LAYOUT_LEVEL`, `LAYOUT_DECLARATION`, `LAYOUT_STATEMENT`, `LAYOUT_OVERLOAD`**: AST selector strings for a blank-line layout rule (`padding-line-between-statements`). They target declarations at file level and directly inside composable (`useX`) or `defineStore` setup bodies. Function overload signatures are excluded. The comments in the file cite a code-layout convention document.
- **`localPlugin`**: wraps the project's local rules (`localRules`) as one plugin object, so every `local/*` block shares it. Flat config rejects two different objects under the same plugin key.
- **`shopModuleNames`**: the modules tagged `tier:shop` in their module manifest, taken from `moduleTiers`.
- **`assertAcyclicModuleEdges(moduleDependsOn)`**: runs at load time, so a module dependency cycle fails every lint run.
- **`moduleDependencyPolicies`**: per-module `boundaries/dependencies` policies, generated from `moduleFolderNames`.
  - A module may import only the `index.ts` of the siblings in its `dependsOn`.
  - A module's `spec` files may also reach those siblings' `tests/**`.
  - A `core` module may not import any `shop` module.
- **`boundariesElements`**: element descriptors for the tiers `domain`, `module`, `kernel`, `ui`, `infrastructure`, `i18n`, `app` and `types`. `module` and `domain` capture the module name from the path.
- **`boundariesFiles`**: individually named files with categories (`composition-root`, `registry`, `ambient`, `spec`, `infra-app-state`).
- **`layerDependencyPolicies`**: the tier-ladder policies. The visible part allows external npm packages and `types` for everyone. It also limits `i18n` to itself and `infrastructure` to itself plus `i18n`. The rest of the array is not visible in the content I was given.

## Relationships
- `scripts/module-manifest.ts` supplies `assertAcyclicModuleEdges`, `moduleDependsOn`, `moduleFolderNames` and `moduleTiers`. They drive the generated module policies.
- `scripts/eslint/index.ts` supplies the local rules, which become `localPlugin`.
- `scripts/eslint/design-config.ts` exports `designLintConfig`, and `scripts/design-policy.ts` exports `DESIGN_POLICY`. Both are imported for the design-related lint configuration.
- `scripts/eslint/ui-guidelines-config.ts` exports `uiGuidelinesConfig`, `bannedGluedTranslations` and `bannedLayoutReads`.
- `scripts/e2e/cypress-spec-globs.ts` supplies `ALL_SPEC_GLOBS`, the Cypress spec file globs.

The visible part of the file doesn't show how these imports are used, apart from the module-manifest ones.

## Notes
- **Policy order:** in `layerDependencyPolicies`, the last matching policy wins. Narrower overrides, such as `ui` being barred from `session.ts` and `observability`, must come after the broader allows.
- **Descriptor order:** in `boundariesElements`, the first matching descriptor wins, so `domain` must precede `module`.
- **Anchoring:** `partialMatch: false` anchors patterns at the repo root.
- **File classification:** `boundariesFiles` names files one by one rather than with wildcards. That way `boundaries/no-unknown-files` forces each new file to be classified.
- **Tier ladder:** `i18n → infrastructure → ui → kernel → modules(+domain) → app`. A tier may import the tiers below it. Nothing may import `app`.
- **Backend names:** `dependsOn` values are backend module names. Any with no matching frontend folder (for example `addresses`, `audit-logs`, `invoicing`) are filtered out.
- **Unclassified imports:** imports that resolve outside `src/` match no element, so the boundaries rule doesn't see them.
>>>>>>> core
