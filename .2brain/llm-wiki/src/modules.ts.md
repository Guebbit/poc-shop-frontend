---
source: src/modules.ts
source_sha256: be90875d98d223912cb659e8ae57f5afc25c84e8a597c2c678bd2df0576604fe
context_sha256: de744ec85180a14d01b432c5b25b0ca31a072ba5c1a493c7c28644afcf2d5a1e
generated_at: 2026-12-14T10:07:28.718232+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules.ts

## Purpose
The single registry of which domain modules this build serves. It contains no module names itself: the list is generated, so adding a domain means creating a folder under `src/modules/` and running `npm run regenerate`, and removing one means deleting the folder and regenerating.

## Key elements
- `enabledModules`: re-exported from `./modules.generated`. It is the generated list of enabled modules and the file's only export.

## Relationships
- `src/kernel/registry.ts` and `src/main.ts` are its graph neighbors. The file's content shows no imports from them and does not describe how they use it, so no interaction is documented here beyond the module being a registry that other code can read.

## Notes
- Don't hand-edit the list. Regenerate it with `npm run regenerate`.
- The list lives in `./modules.generated`, produced by `scripts/module-registry.ts`. The generator lists modules alphabetically. That order sets the order route records are spliced into the tree, which doesn't matter for distinct paths because vue-router ranks routes itself.
- By design nothing here names a module. If something else breaks when a module is added or removed, treat that as real coupling to fix, not something to automate away.
