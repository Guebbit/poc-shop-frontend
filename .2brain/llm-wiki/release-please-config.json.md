---
source: release-please-config.json
generated_at: 2026-12-14T09:25:42.603630+00:00
model: claude-code:claude-sonnet-5-5
---

# release-please-config.json

## Purpose
Configuration for [release-please](https://github.com/googleapis/release-please), Google's tool for automating releases from commit history. It declares how the repository's release PRs, version bumps, and changelog are managed.

## Key elements
- `$schema`: points to release-please's published JSON schema, enabling editor validation and autocomplete.
- `release-type: "node"`: treats the project as a Node.js package.
- `packages`: maps package paths to per-package settings. It has a single entry, `"."` (the repository root), so this is a single-package setup.
  - `changelog-path`: set to `"CHANGELOG.md"`, the changelog path release-please uses for the root package.

## Relationships
No neighbors in the dependency graph. The file is read by release-please tooling and is not imported by other files in the codebase.

## Notes
- Only the root package is configured. Adding more entries under `packages` would turn this into a monorepo setup.
- The file declares no other options, so release-please defaults apply to everything else.
