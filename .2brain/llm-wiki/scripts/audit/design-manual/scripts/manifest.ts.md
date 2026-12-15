---
source: scripts/audit/design-manual/scripts/manifest.ts
source_sha256: 57e086025461730e32819deb7ecc97a14e4ff7366dcec6cfe984e42d6afc370e
context_sha256: a4323843182295c6e3869bfa23f92dfdbfc3a59860bcde726baffd11c6c53f3f
generated_at: 2026-12-14T09:28:15.659141+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/audit/design-manual/scripts/manifest.ts

## Purpose
Defines the manifest of one design capture: what was shot, from which commit, at which sizes. The capture (Cypress Node tasks) writes it, and the batch planner and citation check read it. The file is mostly pure types, plus one function (`mergeManifests`) that joins the partial manifests the specs of a run produce.

## Key elements
- `CAPTURE_DIR` (`reports/audit/design-manual/capture`): where a run writes its tiles, the manifest and the batch plan. It is gitignored with the rest of `reports/`, so a capture is disposable.
- `REPORT_DIR` (`reports/audit/design-manual`): where the review writes findings, verified findings and the final report.
- `InputFact`: the label, `type`, `inputmode`, `autocomplete` and `enterkeyhint` of a form control, i.e. what it asks the phone keyboard for.
- `PageGeometry`: stitched height, `scrollWidth`/`clientWidth`, the fixed `bandTop`/`bandBottom` cut from segments, and `stickyRepeats`, which marks a sticky element repeating across segments as not a duplicated element.
- `DesignTile`: one model-sized PNG slice, with repo-relative `path`, size, `offsetY` on the stitched page, and `estimatedTokens` (w×h/750) for the planner.
- `DesignShot`: one screen in one state, at one size and theme. Fields include:
  - `id`, a slug of the form `<module>--<case>--<viewport>--<theme>[--<locale>]`.
  - `module`, which is the batch key and the row to look up in `docs/understand/sitemap.md`.
  - The declaring `spec`, `caseName`, `route`, `role`, `viewport`, `size`, `touch`, `theme`, `locale` and `state` (`first-paint`, `prepared`, `loading`, `error` or `empty`).
  - `tiles`, `page`, `fixed` (non-band fixed elements such as toasts or a FAB, shown in the first segment only), `inputs` and `headings` (the h1–h3 outline).
- `DesignCaptureManifest`: the run-level record. It holds `version: 1`, `gitHead`, `dirty` paths, `capturedAt`, `scope` (empty means the whole app), the `viewports` table, `chromeSources` and all `shots`.
- `mergeManifests(parts)`: merges per-spec manifests into one.
  - The header (commit, instant, scope) comes from the first part.
  - `viewports` and `chromeSources` are unions; shots keep run order.
  - It throws `RangeError` when `parts` is empty, or when two shots share an `id`.

## Relationships
- Imports the `ViewportName` type from `scripts/e2e/viewports.ts`. The manifest's `viewports` field is a copy of that table.
- The capture side (`capture.ts`, `capture-task.ts`, and the Cypress support in `tests/support/e2e/design-capture.ts`) produces the shots and the per-spec parts that are merged.
- `plan.ts`, `plan-batches.ts` and `check.ts` consume the manifest. The planner uses `module` and `estimatedTokens`, and the citation check reads the shots. `CAPTURE_DIR` and `REPORT_DIR` give these scripts their locations.
- Tests: `tests/unit/scripts/audit/design-manifest.spec.ts` (the manifest and merge), plus `capture-task.spec.ts` and `plan-batches.spec.ts`.

## Notes
- `mergeManifests` rejects duplicate ids because two cases colliding on one slug would silently overwrite each other's tiles.
- Only the header of the first part is kept. Later parts' `gitHead`, `capturedAt`, `scope` and `dirty` are ignored.
- For `viewports`, later parts win on a duplicate key, since `Object.fromEntries` is used.
- `version` is the literal `1` and is bumped when a field changes meaning.
