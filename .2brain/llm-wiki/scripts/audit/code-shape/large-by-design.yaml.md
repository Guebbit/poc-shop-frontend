---
source: scripts/audit/code-shape/large-by-design.yaml
source_sha256: 9d1a37c6bf7776c5f070fccfbcc136f1b237a394320a3d7bb5c8edab0cf098c9
context_sha256: a0cf745376b3f855a25c9664860311050c69fbad7f4e5201c604f948943b26a7
generated_at: 2026-12-19T10:45:37.627750+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/audit/code-shape/large-by-design.yaml

## Purpose
An allowlist of files that the code-shape audit's "Large Class" step should skip because they are large on purpose. Each entry is a repo-relative path plus the reason one job needs that many lines.

## Key elements
- `files`: the only key. It is a list of entries (path and justification) and is currently empty (`files: []`).

## Relationships
- `scripts/audit/code-shape/SKILL.md` defines the code-shape audit. This file is the exemption list its Large Class step reads.

## Notes
- Add an entry only after the audit has named the file's jobs and found that the file has just one. Size alone is not a reason to add it.
- The file contains no entries yet, so no file is currently exempt.
- The comments in the file describe the entry format (path plus reason), but the YAML has no example entry. The exact field names for an entry are not shown here, so check `SKILL.md` before adding one.
