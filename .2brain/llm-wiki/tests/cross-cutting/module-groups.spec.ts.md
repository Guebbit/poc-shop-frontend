---
source: tests/cross-cutting/module-groups.spec.ts
source_sha256: 3f340335339f9b4c7d6868da6c7c753907215c0eb3dcab6423daf03634b277e7
context_sha256: cdd0d50eb76a4e0476c87db72519f98a7b7f92a9d8767bb9efb753458ea4bf5d
generated_at: 2026-12-14T13:38:27.781688+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/cross-cutting/module-groups.spec.ts

## Purpose
A Vitest spec that checks every enabled module sits on the `core | shop` tier axis. The tier is the `tier:` tag in the module's own manifest file under `src/modules/<name>/`. A module with no manifest, or with tags that don't contain exactly one tier, fails here instead of defaulting silently. Adding a module therefore has to be a deliberate choice. The file header describes this as the completeness half of a guarantee. The other half is an ESLint rule, `core-may-not-import-shop`, which reads the same tiers to enforce import direction.

## Key elements
The `describe` block "every module sits on the core | shop axis" has four tests:
- **Valid tier per folder:** asserts `moduleManifestProblems` is an empty array.
- **Every enabled module has a tier:** filters `enabledModules` for names missing from `moduleTiers`. It expects no messages of the form `Module "<name>" has no tier in src/modules/<name>/module.yaml.`
- **Folders and registry match:** the sorted names from `enabledModules` must equal the sorted `moduleFolderNames`. This checks both directions.
- **Non-empty guard:** requires at least 1 enabled module and at least 1 entry in `moduleTiers`. The floor is deliberately 1 rather than the current module count, so deleting a domain doesn't also delete this canary. Its purpose is to stop an empty registry or an unread manifest from making the other checks pass by checking nothing.

## Relationships
- **`scripts/module-manifest.ts`:** supplies `moduleFolderNames`, `moduleTiers` and `moduleManifestProblems`. The header says this script reads each module's manifest. The spec only asserts on what it exports.
- **`@/modules`:** supplies `enabledModules`, the registry the spec compares against the manifest data.

## Notes
- The manifest parsing and the rules for what counts as a valid tier live in `scripts/module-manifest.ts`. This spec only checks the results.
- The `.toSorted()` calls compare module names regardless of order.
