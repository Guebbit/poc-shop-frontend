---
source: release-please-config.json
generated_at: 2026-12-19T10:45:25.582594+00:00
model: claude-code:claude-sonnet-5-5
---

# release-please-config.json

## Purpose
Configuration for [release-please](https://github.com/googleapis/release-please), Google's tool for automating releases and changelogs. It tells release-please how to treat this repository when it prepares release PRs.

## Key elements
- `$schema`: points to release-please's published JSON schema, enabling editor validation and autocomplete.
- `release-type: "node"`: treats the project as a Node.js package, so versioning follows release-please's Node strategy.
- `packages`: maps package paths to per-package settings. It has a single entry, `"."`, which is the repository root.
  - `changelog-path: "CHANGELOG.md"`: the changelog file release-please writes release notes to for the root package.

## Relationships
No graph neighbors. The file is read by release-please tooling, such as a CI workflow or the GitHub app. It isn't imported by any code in the repo.

## Notes
- Having a `packages` map means this is a manifest-style configuration. Release-please typically pairs it with a separate manifest file that tracks current versions. That manifest is not part of this file's content.
- The repo is configured as a single package at the root. Adding more packages means adding more entries under `packages`.
