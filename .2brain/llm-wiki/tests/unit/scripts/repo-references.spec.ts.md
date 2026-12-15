---
source: tests/unit/scripts/repo-references.spec.ts
source_sha256: 03628c142df9e975aed9cbe9f95088ddca952da8b43cdf26617345eef4177e24
context_sha256: d7f9fbac2d56d09025a30663f18d9ded24b531aadf24eaebbedf7793d362c595
generated_at: 2026-12-14T15:06:46.966658+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/scripts/repo-references.spec.ts

## Purpose
Unit tests for `scripts/docs/repo-references.ts`, the module that provides the tracked-file set used to resolve reference checks (citations of repo paths). The tests cover `trackedTargets`, which determines what a citation may resolve to, and `allowed`, which identifies paths a clean checkout legitimately lacks.

## Key elements
- **`trackedTargets` suite**: Each case runs against a scratch git repo built in `beforeEach`, so the test controls exactly which files git tracks.
  - The repo is created in an OS temp dir with `git init`.
  - It stages two fixture files without committing: a source file under `src/`, and a `.2brain` wiki mirror page for a different, nonexistent source file.
  - `afterEach` removes the directory.
  - Cases:
    - A tracked source file resolves in `targets`.
    - A `.2brain` mirror page doesn't vouch for a missing source file: neither the mirror's path with the `.2brain/llm-wiki/` prefix stripped nor its bare file name appears in `targets`.
    - A file deleted from the working tree but not yet staged no longer resolves.
    - `.2brain` is not in the returned `roots`.
- **`allowed` suite**: Pure path checks with no git setup.
  - A generated file is accepted by its bare name or its full path (a `static-pages.generated` file, with or without its directory prefix).
  - A directory on the way to an allowlisted prefix is accepted (`reports`, `reports/mutation`).
  - A path that is neither allowlisted nor on the way to one is refused (a nonexistent `.ts` file under `src/`).
- **`run`**: A promisified `execFile`, used to invoke git without blocking the event loop.

## Relationships
- Imports `trackedTargets` and `allowed` from `scripts/docs/repo-references.ts`, the code under test. `trackedTargets(root)` returns an object with `targets` and `roots` sets.
- Imports `gitEnvironment` from `scripts/git-base.ts` and passes it as `env` to the `git init` and `git add` calls, so the scratch repo is set up with the project's git environment.

## Notes
- The tests rely on `git ls-files` listing the index, so staging is enough and no commit is made. A file deleted without being staged is expected to drop out of `targets`.
- The `.2brain` mirror-page fixture exists to check that a wiki mirror page can't make a deleted source file look valid.
