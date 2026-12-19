---
source: scripts/pairing/spec-identity.ts
source_sha256: 26389c2e108400a1085cc7101812e3ea8744c5420dc1344eb0c5a87704160522
<<<<<<< HEAD
context_sha256: 2bdadf76f6a432ddea6021749b587c55d314da46821cf988769a208cf9cb243e
generated_at: 2026-12-14T09:47:36.429041+00:00
=======
context_sha256: 39761eee39d8a0dff8ccec8b69ff6d0b187ae1d040e1cc1b984479996984a1c8
generated_at: 2026-12-19T06:06:36.546734+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# scripts/pairing/spec-identity.ts

## Purpose
<<<<<<< HEAD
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
=======
Implements the cross-repo contract check. A fixed set of files exists identically in both this frontend repo and the paired backend, and codegen on both sides reads the specs among them. This file lists those files and compares them against a sibling checkout, so a one-sided edit (which would still be a valid spec and pass each repo's own CI) gets caught. The backend carries the same list and comparison. The one part it doesn't share is `fingerprint`, because this repo can pair with either backend (Node or PHP), and the two serialise YAML differently.

## Key elements
- `RepoRole` (`'backend' | 'frontend'`) and `THIS_REPO`: which side this checkout is. It is the one value that differs from the backend's copy and is set to `'frontend'`. `siblingRole(role)` returns the other side.
- `SharedFile`: a pair of paths, `backend` and `frontend`, since the two repos don't always name a file the same way.
- `SHARED_FILES`: the list of files that must match. The entries are:
  - `openapi.yaml`
  - the backend's public async contract, which lands here as `asyncapi.yaml`
  - the authorization keys YAML, kept here at `contracts/authorization-keys.generated.yaml`
  - the frontend-links YAML
  - the cookies YAML
  - three webhook-sink TLS PEM files: CA, cert and key
- `SpecComparisonStatus` (`'match' | 'drift' | 'missing-here' | 'missing-there'`) and `SpecComparison`: the result for one file. It holds `file`, `siblingFile`, optional `ours` and `theirs` fingerprints, and `status`.
- `hashFile(filePath)`: sha256 of the raw bytes.
- `fingerprint(filePath)`: for `.yaml` and `.yml` files, parses the YAML, normalises it, and hashes the JSON of the result. Every other extension falls back to `hashFile`.
- `compareSharedFiles(siblingRoot, here = process.cwd(), role = THIS_REPO)`: compares every entry in `SHARED_FILES` against the sibling checkout and returns a `SpecComparison[]`.
- `sharedFileProblems(comparisons)`: filters out `match` results, leaving only what is worth printing.
- A private `describe` helper names a pair as one path, or as `file ↔ siblingFile` when the names differ. The source shown here is cut off partway through the doc comment on the message-rendering function that follows it, so I can't say what that function is called or what it returns beyond "an empty string when there is nothing wrong".

## Relationships
- `scripts/pairing/check-spec-identity.ts` sits next to this file in the dependency graph. It is presumably the script that uses these exports, but that isn't visible in the content shown.
- `tests/unit/scripts/pairing/spec-identity.spec.ts` is the unit test for this module.
- `src/modules/locales/tests/use-dictionary-aggregation.spec.ts` and `tests/unit/scripts/mutation/ci/waves.spec.ts` are also graph neighbours. The visible content doesn't show how they relate to this file.
- Uses `yaml` (`parse`) plus the Node built-ins `crypto`, `fs` and `path`.

## Notes
- **Membership rule:** every entry is produced in the backend and copied here, so the frontend copy is an output. If a copy forks, the backend is right, and `sync:frontend` applies it. Editing the copy by hand gets reverted at the next regeneration.
- **Deliberately excluded:**
  - files that are only identical by convention: favicons, `.prettierrc`, `.dockerignore`, `.husky/*`, `docker/nginx.docs.conf` and `docs/.vitepress/theme/*`
  - hand-maintained shared scripts such as `check-mutation-baseline`, `report-test-results` and `generate-asyncapi-types.ts`
  - anything this repo can regenerate from a file already in the list, such as the generated realtime types and the API client collections
- **Normalisation:** `normalise` sorts map keys and leaves list order alone. It strips trailing newlines from strings but not trailing spaces. It mirrors the backend's `SharedContract::normalise()`.
- **Why YAML is parsed:** the PHP backend's `symfony/yaml` quotes and reflows differently from the Node backend's redocly output. Hashing raw bytes would report formatting-only differences as drift.
- **Missing files:** `compareSharedFiles` never throws on one. It reports `missing-here` or `missing-there`, so a wrong sibling path (every file `missing-there`) is distinguishable from one deleted file.
- **Keeping the lists in sync:** if you add a shared file, add it to the backend's list too. The two lists are meant to match.
>>>>>>> core
