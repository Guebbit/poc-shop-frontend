---
source: scripts/audit/tier-parity/tier-parity.ts
source_sha256: 7d870e08f32940c6a68456215e6cf2e7cf051ed37d29b23274b483f18b7ef081
context_sha256: fbe453eadb9b80d726b7d10e4b1894c2d0f88c7fcd6aafcce8a1e9d72a6fbf16
generated_at: 2026-12-19T10:47:18.514188+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/audit/tier-parity/tier-parity.ts

## Purpose
Implements the "tier parity" audit. Outside `src/modules/`, files should be identical on every fork tier, except for differences that `tier-parity.yaml` names with a reason. The audit is report-only: it lists differences and never edits a branch. It is run via `npm run audit:tier-parity` and cited by the ddd-drift audit. The paired frontend carries a byte-identical copy of this file.

## Key elements
- `configSchema` / `TierParityConfig`: a zod schema and its inferred type for `tier-parity.yaml`.
  - `tiers`: at least two entries, each with a `name` and a branch `ref`, in merge-forward order.
  - `counted`: path prefixes that differ by design. They are counted but not listed.
  - `allowed`: entries with `between` (two tier names), a `path` (a file, or a folder ending in `/`) and a non-empty `reason`.
- `PairReport`: the result for one pair of neighbouring tiers. Fields:
  - `from` and `to`: the two tier names.
  - `counted`: the number of differing files under a `counted` prefix.
  - `allowed`: differing files an allow-list entry explains, each with its reason.
  - `unexplained`: differing files nothing explains. These are the findings.
  - `staleEntries`: allow-list entries for the pair that match no differing file.
- `loadConfig(file)`: reads the YAML and validates it with zod. It throws a `ZodError` if the file doesn't match the schema.
- `differingFiles(repo, from, to)`: runs `git diff --name-only -z --no-renames <from> <to> -- . :!src/modules`. It returns sorted repo-relative paths. A rename shows up as a delete plus an add. It throws if git can't resolve a ref.
- `covers(entry, file)`: an internal helper. An entry ending in `/` covers every file under that prefix. Any other entry covers only an exact path match.
- `tierParity(repo, config)`: compares each tier with the one before it. For each pair it does the following:
  - Gets the differing files.
  - Drops those under `counted` prefixes, and records how many were dropped.
  - Matches the rest against the `allowed` entries for that pair.
  - Reports what is left as `unexplained`.
  - Flags allow-list entries that cover none of the remaining files as stale.
- `formatReport(reports)`: renders the reports as Markdown, one `## from → to` section per pair. Each section shows the unexplained files, the allowed count, the counted count and any stale entries.

## Relationships
- `run-tier-parity.ts`: sits alongside this file. It is presumably the entry point behind `npm run audit:tier-parity`, using these exports.
- `tier-parity.yaml`: the config that `loadConfig` parses and validates.
- `scripts/git-base.ts`: supplies `gitEnvironment()`, the environment passed to the `git` child process in `differingFiles`.
- `tests/unit/scripts/audit/tier-parity.spec.ts`: the unit tests for this module.
- `tests/unit/scripts/mutation/ci/waves.spec.ts`: listed as a graph neighbour. Nothing in this file shows how the two interact.

## Notes
- Only `src/modules` is excluded from the diff, via a git pathspec. The `counted` prefixes are filtered afterwards, so they are still tallied.
- `tierParity` pairs `tiers[index]` with `tiers[index + 1]`, because `slice(1)` offsets the index by one.
- Because the file is mirrored byte-for-byte in the paired frontend, changes should be kept in sync across both repos.
- `git diff` output is buffered with a 256 MiB `maxBuffer`.
