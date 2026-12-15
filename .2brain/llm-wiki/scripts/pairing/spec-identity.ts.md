---
source: scripts/pairing/spec-identity.ts
source_sha256: 26389c2e108400a1085cc7101812e3ea8744c5420dc1344eb0c5a87704160522
context_sha256: 2bdadf76f6a432ddea6021749b587c55d314da46821cf988769a208cf9cb243e
generated_at: 2026-12-14T09:47:36.429041+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/pairing/spec-identity.ts

## Purpose
Implements the cross-repo contract check between this frontend repo and its paired backend. A fixed list of files exists identically in both checkouts, and codegen on both sides reads them. A silent fork of one would not fail either CI. This module defines that list and compares each file against a sibling checkout. It is a twin of the backend's own copy of the list and comparison, except for `fingerprint`, which this repo needs because it can pair with either the Node or the PHP backend.

## Key elements
- `RepoRole` / `THIS_REPO` / `siblingRole()`: the `'backend' | 'frontend'` role type. `THIS_REPO` is `'frontend'` and is the one value that differs from the backend's copy. `siblingRole` returns the other side.
- `SharedFile`: a `{ backend, frontend }` pair of relative paths, because the two repos do not always name a file the same way.
- `SHARED_FILES`: the membership list. Entries are `openapi.yaml`, the shared async contract (the backend's public AsyncAPI subset, which arrives here as `asyncapi.yaml`), the authorization keys, the frontend-links, the cookies YAMLs under `contracts/`, and the three webhook-sink TLS `.pem` files under `scripts/e2e/tls/`.
- `SpecComparisonStatus` / `SpecComparison`: the result types. Status is `match`, `drift`, `missing-here` or `missing-there`. A result holds `file`, `siblingFile` and the optional `ours` and `theirs` fingerprints.
- `hashFile(path)`: sha256 of the raw bytes.
- `fingerprint(path)`: for `.yaml` and `.yml`, parses the file, normalises it, and hashes the JSON. Every other extension is hashed as raw bytes via `hashFile`.
- `normalise` (private): sorts map keys, keeps list order, and strips trailing newlines from strings. It mirrors the backend's `SharedContract::normalise()`.
- `compareSharedFiles(siblingRoot, here = cwd, role = THIS_REPO)`: maps over `SHARED_FILES` and returns one `SpecComparison` per entry. It never throws on missing files.
- `sharedFileProblems(comparisons)`: filters out `match` results.
- `describe` (private): formats a pair as `file` or `file ↔ siblingFile`.
- The file continues past this point with message-rendering code that is not covered here.

## Relationships
- `scripts/pairing/check-spec-identity.ts` is the evident runner. It would call `compareSharedFiles` and `sharedFileProblems` and print the result. Only the exports are visible here, not the caller.
- `scripts/pairing/paired-backend-path.ts` is related through the dependency graph. The header says `.env`'s `BACKEND_PATH` decides which backend is paired, which is the sibling root passed in.
- `tests/unit/scripts/pairing/spec-identity.spec.ts` is the unit test for this module.
- `src/modules/locales/tests/use-dictionary-aggregation.spec.ts` is linked in the graph. The visible code does not show how.
- `docs/reference/scripts.md` documents the script.

## Notes
- Every entry in `SHARED_FILES` is produced in the backend and copied here. The fix for drift is to re-sync with `sync:frontend`, not to edit this repo's copy.
- Membership means "a fork causes a silent bug". Files that are identical only by convention are deliberately excluded: favicons, `.prettierrc`, `.husky/*`, and the shared scripts such as `check-mutation-baseline`. Anything this repo can regenerate from a file already in the list is excluded too.
- Fingerprinting parses YAML so that formatting differences between the backends (`symfony/yaml` quoting and reflowing) do not count as drift. Map key order and trailing newlines are ignored. List order and trailing spaces are significant.
- Missing files get their own status so a wrong sibling path (every entry `missing-there`) can be told apart from a single deleted file.
- When adding a file, the header says the backend carries the same list, so the change is a one-line copy on the other side.
