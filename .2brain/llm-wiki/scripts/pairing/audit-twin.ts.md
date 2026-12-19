---
source: scripts/pairing/audit-twin.ts
source_sha256: c33c63b517933dfbeb0ee6409b6952ab9b9fef4a241e99af0c709cdf562d693d
context_sha256: 4a766ffaba3022dcbf0b384c3030401b3e60172997064965c8ca0600fdac3d5b
generated_at: 2026-12-19T10:56:01.833390+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/pairing/audit-twin.ts

## Purpose
Checks that the audit files shared by this repo and its sibling (frontend) checkout stay identical, so a change made on one side can't silently diverge. The frontend carries a byte-identical copy of this script. It is deliberately separate from the `SHARED_FILES` list, which only holds files this repo produces and copies across. The twin files are authored on either side.

## Key elements
- `AUDIT_TWIN_FILES`: the three compared paths: `scripts/audit/RULES.md`, `scripts/audit/check-clean.ts` and `scripts/ci/check-workflows.mts`.
- `PER_REPO_MARKER`: the string `<!-- per-repo -->`. A line containing it is left out of the comparison.
- `AuditTwinProblem`: `{ file, status }`, where status is `'drift'`, `'missing-here'` or `'missing-there'`.
- `comparableText(text)`: splits on newlines, drops lines containing the marker, and rejoins.
- `compareAuditTwin(siblingRoot, here = process.cwd())`: for each twin file, reports `missing-here` or `missing-there` if a copy is absent. Otherwise it compares the `comparableText` of both copies and reports `drift` if they differ. It returns only the problems, so an empty array means the pair agrees.
- `formatAuditTwinProblems(problems, siblingRoot)`: returns an empty string for no problems. Otherwise it returns a message listing `file: status` per problem, with a hint to make the change in both repos or mark a line that may differ.

## Relationships
- `tests/unit/scripts/pairing/audit-twin.spec.ts` is the unit test for these exports.
- `scripts/pairing/check-spec-identity.ts` sits in the same `pairing` folder as a related cross-repo consistency check. This file's content shows no direct import or call between the two.
- `tests/unit/scripts/mutation/ci/waves.spec.ts` is linked in the dependency graph. This file's content shows no direct interaction.

## Notes
- The marker filter is applied to every file, not only `RULES.md`, even though the docs describe it as a Markdown feature. Any line in any twin file that contains the marker string is ignored.
- Comparison is on exact text after filtering. The `.ts` and `.mts` files must match exactly, with no normalization of whitespace or line endings.
- The `existsSync` checks run before reads, so a file missing here is reported even if it is also missing in the sibling.
- The module only exports pure functions. It has no CLI entry point, so a caller must supply `siblingRoot` and print the formatted message.
