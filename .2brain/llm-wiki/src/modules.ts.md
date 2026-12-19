---
source: src/modules.ts
source_sha256: be90875d98d223912cb659e8ae57f5afc25c84e8a597c2c678bd2df0576604fe
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-19T11:07:21.344184+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules.ts

## Purpose
This file is the registry of which domain modules this build serves. It deliberately names no module. The list is generated, so adding or removing a domain means adding or deleting a folder under `src/modules/` and running `npm run regenerate`. Any other breakage after that is real coupling that should stay visible.

## Key elements
- `enabledModules`: re-exported from `./modules.generated`. It is the generated list of enabled domain modules and the file's only export.

## Relationships
- The graph shows no neighbors, so no interactions with other tracked files are documented here.

## Notes
- Don't edit the module list by hand. Add or remove a folder under `src/modules/` and run `npm run regenerate`.
- Per the file's comments, the generator is `scripts/module-registry.ts`. It produces `./modules.generated`, which this file re-exports.
- The generator lists modules alphabetically. That order sets the order in which route records are spliced into the route tree. The comments say vue-router's own ranking makes this order irrelevant for distinct paths.
