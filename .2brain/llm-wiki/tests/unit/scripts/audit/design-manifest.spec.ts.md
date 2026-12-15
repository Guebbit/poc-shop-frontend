---
source: tests/unit/scripts/audit/design-manifest.spec.ts
source_sha256: 503ddf00fb247ec339cbe4f54ca99b0c943d8c83e6501d38a249bbf8decaea91
context_sha256: 15a1df1f2abc92b88dbb35e21ff33b3d687b7713a733ce5d5602591f91213103
generated_at: 2026-12-14T14:56:03.059114+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/scripts/audit/design-manifest.spec.ts

## Purpose
Vitest unit tests for `mergeManifests`, which combines the manifest parts from one design-capture run into a single `DesignCaptureManifest`. The tests pin down the merge rules: shot ordering, which part supplies the header, how viewports and chrome sources are combined, and which inputs are rejected.

## Key elements
- `shotNamed(id)`: builds a `DesignShot` stub with only an `id`, via `asStub`.
- `part(shots, extra)`: builds a minimal valid manifest part (`version: 1`, `gitHead: 'abc'`, empty `dirty`, `viewports` and `chromeSources`, fixed `capturedAt`, empty `scope`) holding the given shot ids. `extra` overrides any field.
- `describe('mergeManifests')` cases:
  - Shots keep run order across parts (`a, b, c`).
  - The header comes from the first part (checked through `gitHead`).
  - Viewports are unioned by key (`phone` and `desktop`), and `chromeSources` are merged into a de-duplicated list, with a path that appears in both parts listed once.
  - Two shots with the same id throw an error matching `/share the id a/`.
  - An empty array throws a `RangeError`.

## Relationships
- Imports `mergeManifests` and the `DesignCaptureManifest` and `DesignShot` types from `scripts/audit/design-manual/scripts/manifest.ts`, the code under test.
- Imports `asStub` from `tests/support/stub.ts` to build partial `DesignShot` objects without constructing full shots.

## Notes
- Shots are stubs holding only `id`, so the tests assume the merge reads nothing else from a shot.
- The viewport assertion sorts keys with `Object.keys(...).toSorted()`, while the chrome-source assertion is an order-sensitive `toEqual`. The expected order is first-seen, with the duplicate dropped.
