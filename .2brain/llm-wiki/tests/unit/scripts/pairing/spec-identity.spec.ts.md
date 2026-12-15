---
source: tests/unit/scripts/pairing/spec-identity.spec.ts
source_sha256: 3c825a5f32e3b15796612540be54d48fd99e8e6eb21eef094278e38777bcc802
context_sha256: 4cf251fe296972faa59b2da9bb81f83027f475f6f9e18aea0a640e5903f3779f
generated_at: 2026-12-14T15:06:35.416779+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/scripts/pairing/spec-identity.spec.ts

## Purpose
Vitest suite for `scripts/pairing/spec-identity.ts`, the cross-repo contract check that compares shared files (OpenAPI/AsyncAPI specs, contract YAMLs, e2e TLS fixtures) between this frontend repo and its paired backend. It tests the comparison logic against synthetic temp-directory roots, so it runs even when the sibling checkout is absent. It also tests the YAML fingerprinting, which is unique to this repo's copy of the module. The live "do the two repos agree today" check is a separate CI job, not this suite.

## Key elements
- **`makeRoot` / `root`**: create a temp repo root holding given files. `root` also registers it for removal in `afterAll`.
- **`sharedFiles(role)`**: builds fixture contents for every `SHARED_FILES` entry as the given side spells it. Contents are keyed by pair index, not path, because the two sides name some files differently.
- **`forkedOpenApi`, `withoutFile`**: fixture helpers that fork the OpenAPI contract's contents and drop one file.
- **`HERE` / `THERE`**: roles `'frontend'` and `'backend'`.
- **`CROSS_PATH`**: the first `SHARED_FILES` pair whose backend and frontend paths differ.
- **`describe('SHARED_FILES')`**:
  - `siblingRole(THIS_REPO)` is `'backend'`.
  - The list has exactly eight frontend paths: openapi, asyncapi, the authorization-keys, frontend-links and cookies contract YAMLs, and three webhook-sink TLS PEMs.
  - A generated AsyncAPI TypeScript file that this repo regenerates from a listed file is excluded.
  - At least one cross-path pair exists.
  - There are no duplicates.
- **`describe('compareSharedFiles')`**: checks the following cases.
  - Identical copies give all `match`.
  - A cross-path pair matches across its two names.
  - A one-sided edit gives `drift`.
  - An empty sibling gives `missing-there`, with `theirs` undefined.
  - A file deleted here gives `missing-here`.
  - Empty roots do not throw.
- **`describe('fingerprint')`**: checks the following cases.
  - A non-YAML file gets the same digest as `hashFile`.
  - YAML digests are equal across different quoting, map key order, and block-scalar chomping (`|` vs `|-`).
  - YAML with different content still differs.
  - A list is not reordered the way a map is (this test is cut off in the visible content).

## Relationships
- Imports from `scripts/pairing/spec-identity.ts`: `SHARED_FILES`, `THIS_REPO`, `siblingRole`, `compareSharedFiles`, `formatSharedFileProblems`, `hashFile`, `fingerprint`, `sharedFileProblems` and the `RepoRole` type. This is the only module under test.
- Its header comment says it mirrors the paired backend's own spec-identity test, apart from the fingerprint section.
- `src/modules/shop-tasks/tests/notices.spec.ts` and `tests/unit/ui/use-theme-color-meta.spec.ts` are graph neighbors only. The visible content shows no direct interaction with them.

## Notes
- Fixtures derive from `SHARED_FILES`, so a file added to the check is automatically covered and cannot be added uncovered.
- The "eight files" assertion deliberately fails when the list changes, forcing a conscious update.
- Filenames like `'openapi.yaml'` are held in constants (`OPENAPI`, `ASYNCAPI`) so they can be used as computed keys without tripping the naming-convention lint rule.
- Temp roots are cleaned up once in `afterAll`, not after each case, despite the comment saying "after each case".
