---
source: scripts/audit/tier-parity/tier-parity.ts
source_sha256: 7d870e08f32940c6a68456215e6cf2e7cf051ed37d29b23274b483f18b7ef081
<<<<<<< HEAD
context_sha256: e010e3968ed43c6bf8c7a744dc2c59268a065c8e3aec11928f751504a5f2a46c
generated_at: 2026-12-14T09:29:02.281056+00:00
=======
context_sha256: b5ead46c5696318d83c3b9b613c672f3875b60fc9be8cec6c132557b34c859b8
generated_at: 2026-12-19T06:00:14.194949+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# scripts/audit/tier-parity/tier-parity.ts

## Purpose
<<<<<<< HEAD
Reports how the files outside `src/modules/` differ between fork tiers. These files should be identical on every tier, apart from differences that `tier-parity.yaml` names with a reason. The script only reports and never edits a branch. It is run by `npm run audit:tier-parity` and cited by the ddd-drift audit. The paired frontend carries a byte-identical copy of this file.

## Key elements
- `configSchema` / `TierParityConfig`: the zod schema for `tier-parity.yaml`, and the type inferred from it.
  - `tiers`: at least two entries, each with a `name` and a `ref` (the branch), in merge-forward order.
  - `counted`: path prefixes that are counted but never listed.
  - `allowed`: entries with `between` (a pair of tier names), `path` (a file, or a folder ending in `/`) and a non-empty `reason`.
- `PairReport`: the result for one pair of neighbouring tiers. Its fields are `from`, `to`, `counted`, `allowed` (path plus reason), `unexplained` (the findings) and `staleEntries`.
- `loadConfig(file)`: reads the YAML and validates it against the schema. It throws a `ZodError` if the file doesn't match.
- `differingFiles(repo, from, to)`: runs `git diff --name-only -z --no-renames` between two refs, excluding `src/modules` with a pathspec. It returns sorted repo-relative paths. A rename shows up as a delete plus an add. It throws if git cannot resolve a ref.
- `covers(entry, file)`: internal helper. An entry ending in `/` matches by prefix; any other entry must match the file exactly.
- `tierParity(repo, config)`: compares each tier with the one before it and returns one `PairReport` per pair.
  - Differing files under a `counted` prefix are only counted.
  - Files matching an `allowed` entry for that pair are reported as allowed, with the entry's reason.
  - Every other file is `unexplained`.
  - Allow-list entries for the pair that match no differing file are reported as `staleEntries`.
- `formatReport(reports)`: renders the reports as Markdown, with one `## from → to` section per pair. Each section gives the unexplained files and the counts of allowed and counted files, then lists any stale entries.

## Relationships
- `tier-parity.yaml`: the config that `loadConfig` parses, holding the tiers, the counted prefixes and the allow-list.
- `run-tier-parity.ts`: the neighbour that presumably runs this module through `npm run audit:tier-parity`. This file only exports functions and has no entry point of its own.
- `scripts/git-base.ts`: provides `gitEnvironment()`, which is passed as the environment to the `git diff` call.
- `tests/unit/scripts/audit/tier-parity.spec.ts`: the unit tests for this module.
- `scripts/audit/ui-guidelines/register.yaml`: a graph neighbour, but this file shows no direct interaction with it.

## Notes
- Pairing in `tierParity` relies on `slice(1)`: the index in the mapped slice is the index of the preceding tier in the full list. Tier order in the YAML therefore decides which pairs are compared.
- An `allowed` entry applies only to the exact `[from, to]` pair named in `between`. It is not applied transitively across tiers.
- `counted` is checked first. A file under a counted prefix can never be allowed or unexplained, and allow-list entries covering only such files are reported as stale.
- `maxBuffer` for the git call is 256 MiB.
=======
Checks that the files outside `src/modules/` are the same on every fork tier, except for differences that the tier-parity config names with a reason. It only reports. It never edits a branch. It runs through `npm run audit:tier-parity` and is cited by the ddd-drift audit. The paired frontend carries a byte-identical copy of this file.

## Key elements
- `configSchema` / `TierParityConfig`: the zod schema and inferred type for the tier-parity config file. It has these fields:
  - `tiers`: at least two entries, each with a `name` and a `ref` (branch), in merge-forward order.
  - `counted`: path prefixes that differ by design. They are counted but never listed.
  - `allowed`: entries with a `between` tier pair, a `path` (a file, or a folder ending in `/`) and a non-empty `reason`.
- `PairReport`: the result for one pair of neighbouring tiers. Its fields are `from`, `to`, `counted`, `allowed` (path plus reason), `unexplained` (the findings) and `staleEntries`.
- `loadConfig(file)`: reads and parses the YAML, then validates it with zod. It throws a `ZodError` if the file doesn't match the schema.
- `differingFiles(repo, from, to)`: runs `git diff --name-only -z --no-renames from to -- . :!src/modules`. It returns sorted repo-relative paths, and a rename shows up as a delete plus an add. It uses `gitEnvironment()` for the git environment and a 256 MB `maxBuffer`.
- `tierParity(repo, config)`: compares each tier with the one before it. For each pair it does the following:
  - Splits the differing files into counted (matching a `counted` prefix), allowed (covered by an entry for that pair) and unexplained.
  - Reports allow-list entries that match no differing file as stale.
- `formatReport(reports)`: renders the reports as Markdown, with one `## from → to` section per pair. Each section shows the unexplained files, the allowed count, the counted count and any stale entries.
- `covers` (private): a path matches an entry if it equals the entry, or if the entry ends in `/` and the path starts with it.

## Relationships
- `run-tier-parity.ts` is the runner for this module. It is probably the entry point behind `npm run audit:tier-parity`.
- `scripts/git-base.ts` provides `gitEnvironment()`, which is used for the `git diff` subprocess.
- `tests/unit/scripts/audit/tier-parity.spec.ts` is the unit test for these functions.
- `src/modules/account/module.ts` and `src/modules/` in general are excluded from the diff by the `:!src/modules` pathspec.
- `scripts/audit/ui-guidelines/register.yaml`, `shared/rules/browser-storage.yaml` and `tests/unit/scripts/mutation/ci/waves.spec.ts` are graph neighbours. This file doesn't import or call them directly.

## Notes
- Only neighbouring tiers are compared, in the order given by `tiers`. An `allowed` entry applies only when its `between` pair equals `[previous.name, tier.name]` for that comparison.
- Counted files are excluded before allow-list matching. They can't be reported as unexplained, and they can't make an allow-list entry count as used.
- A stale entry is one with no differing in-scope file under it. This means the allow-list needs cleaning up.
- Each tier's `ref` must be resolvable as a branch in the repo being checked. `git diff` throws if it can't resolve a ref.
>>>>>>> core
