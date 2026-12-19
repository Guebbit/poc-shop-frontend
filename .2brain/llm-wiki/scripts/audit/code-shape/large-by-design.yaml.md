---
source: scripts/audit/code-shape/large-by-design.yaml
source_sha256: 9d1a37c6bf7776c5f070fccfbcc136f1b237a394320a3d7bb5c8edab0cf098c9
<<<<<<< HEAD
context_sha256: a0cf745376b3f855a25c9664860311050c69fbad7f4e5201c604f948943b26a7
generated_at: 2026-12-14T09:25:54.367951+00:00
=======
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-19T05:58:26.056098+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# scripts/audit/code-shape/large-by-design.yaml

## Purpose
<<<<<<< HEAD
An allowlist of files that the code-shape audit's Large Class step skips because their size is intentional. Each entry is a repo-relative path plus the reason one job needs that many lines. It currently contains no entries.

## Key elements
- `files`: a YAML list of entries (path and justification). It is currently empty (`files: []`).

## Relationships
- `scripts/audit/code-shape/SKILL.md`: the audit skill that defines the code-shape steps. Per the file's header comment, its Large Class step skips the files listed here.

## Notes
- Add an entry only after the audit has named the file's jobs and found that the file has just one. Size alone is not a justification.
- Each entry should state the reason, not only the path.
=======
An allowlist of files that are intentionally large. The code-shape audit's Large Class step skips every file listed here. Each entry is meant to pair a repo-relative path with the reason one job needs that many lines.

## Key elements
- `files`: a list of entries to exempt from the Large Class check. It is currently empty (`files: []`), so nothing is exempted.

## Relationships
No graph neighbors are recorded. The header comment says the code-shape audit's Large Class step reads this file. The reading code is not part of this file.

## Notes
- The header comment sets a rule for additions. Add an entry only after the audit has named the file's jobs and found exactly one.
- Each entry should give a repo-relative path and a justification. The file does not define an exact entry schema, because the list is empty.
>>>>>>> core
