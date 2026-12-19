---
source: scripts/pairing/spec-identity.ts
generated_at: 2026-12-19T10:56:43.764988+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/pairing/spec-identity.ts

## Purpose
Implements the cross-repo contract check. A fixed set of files exists identically in both this frontend repo and the paired backend, and codegen on both sides reads the specs among them. A one-line edit in one checkout would fork what both sides believe they share, and neither CI would notice. This module holds the list of shared files and the logic that compares them against a sibling checkout. The backend carries the same list and comparison. The one part it doesn't need is `fingerprint`, because this repo can pair with either backend (`BACKEND_PATH` in `.env` picks which), and the two backends don't serialise YAML identically.

## Key elements
- `RepoRole` (`'backend' | 'frontend'`) and `THIS_REPO`: `THIS_REPO` is `'frontend'`, the one value that differs from the backend's copy.
- `siblingRole(role)`: returns the opposite role.
- `SharedFile`: a `{ backend, frontend }` pair of paths, because a file isn't always named the same on both sides.
- `SHARED_FILES`: the list of files that must match. Entries, given as this repo's path:
  - `openapi.yaml`
  - `asyncapi.yaml`, which the backend keeps as `asyncapi.public.yaml`
  - the authorization keys, `contracts/authorization-keys.generated.yaml`
  - `contracts/frontend-links.yaml`
  - `contracts/cookies.yaml`
  - the three webhook-sink TLS files (CA, cert, key) under `scripts/e2e/tls/`
- `SpecComparisonStatus` (`'match' | 'drift' | 'missing-here' | 'missing-there'`) and `SpecComparison`: the per-file result, with `file`, `siblingFile`, optional `ours` and `theirs` fingerprints, and `status`.
- `hashFile(filePath)`: sha256 of the raw bytes.
- `fingerprint(filePath)`:
  - For `.yaml` and `.yml` files, it parses the YAML, normalises the result, and hashes the JSON.
  - For every other extension, it falls back to `hashFile`.
- `compareSharedFiles(siblingRoot, here = process.cwd(), role = THIS_REPO)`: maps over `SHARED_FILES` and returns a `SpecComparison[]`.
- `sharedFileProblems(comparisons)`: filters out `match` results.
- A private `describe` helper that prints one path, or `a ↔ b` when the names differ.
- The file also contains a function that renders the problems into a human-readable message. The visible content is cut off before it, so this page doesn't describe it.

## Relationships
- `scripts/pairing/check-spec-identity.ts` is the neighbor that consumes these exports to run the check.
- `tests/unit/scripts/pairing/spec-identity.spec.ts` is the unit test for this module.
- `src/modules/locales/tests/use-dictionary-aggregation.spec.ts` and `tests/unit/scripts/mutation/ci/waves.spec.ts` are also graph neighbors. The visible content shows no direct interaction with either.

## Notes
- **Membership rule:** every entry is produced in the backend and copied here, so "which side is right" always has one answer (the backend's, applied by `sync:frontend`). Editing this repo's copy by hand is the failure the list is meant to catch, since the next regeneration reverts it.
- **Deliberately excluded:**
  - Files kept identical only by convention: shared scripts, favicons, `.prettierrc`, `.husky/*` and similar.
  - Anything this repo can regenerate from a file already in the list, such as the generated realtime types and API client collections.
- **`normalise`:**
  - It sorts map keys but leaves list order alone, since order in `security`, `enum` and `parameters` is meaningful.
  - It strips trailing newlines from strings but not trailing spaces.
  - It mirrors the backend's `SharedContract::normalise()`.
- **`fingerprint` rationale:** the PHP backend's `symfony/yaml` quotes and reflows differently from the Node backend's redocly output, so a raw byte hash would report formatting-only differences as drift.
- **Missing files:** `compareSharedFiles` never throws on one. It reports `missing-here` or `missing-there`, so a wrong sibling path (everything `missing-there`) can be told apart from a single deleted file.
- **Keeping the lists in step:** the list is meant to match the backend's rather than be re-derived, so a change to one side's list should be copied to the other.
