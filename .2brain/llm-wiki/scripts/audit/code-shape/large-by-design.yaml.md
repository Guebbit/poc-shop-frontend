---
source: scripts/audit/code-shape/large-by-design.yaml
source_sha256: 9d1a37c6bf7776c5f070fccfbcc136f1b237a394320a3d7bb5c8edab0cf098c9
context_sha256: a0cf745376b3f855a25c9664860311050c69fbad7f4e5201c604f948943b26a7
generated_at: 2026-12-14T09:25:54.367951+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/audit/code-shape/large-by-design.yaml

## Purpose
An allowlist of files that the code-shape audit's Large Class step skips because their size is intentional. Each entry is a repo-relative path plus the reason one job needs that many lines. It currently contains no entries.

## Key elements
- `files`: a YAML list of entries (path and justification). It is currently empty (`files: []`).

## Relationships
- `scripts/audit/code-shape/SKILL.md`: the audit skill that defines the code-shape steps. Per the file's header comment, its Large Class step skips the files listed here.

## Notes
- Add an entry only after the audit has named the file's jobs and found that the file has just one. Size alone is not a justification.
- Each entry should state the reason, not only the path.
