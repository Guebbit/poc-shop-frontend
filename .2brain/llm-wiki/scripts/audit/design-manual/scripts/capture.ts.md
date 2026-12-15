---
source: scripts/audit/design-manual/scripts/capture.ts
generated_at: 2026-12-14T09:27:41.776919+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/audit/design-manual/scripts/capture.ts

## Purpose
CLI script (`npm run audit:design:capture -- [scope]`) that photographs the app for the design review. It runs the module accessibility sweeps in capture mode via `npm run test:e2e:serial`, then merges the rows each spec wrote into a single manifest file in `CAPTURE_DIR`. The scope is empty (everything), `shell`, a module, a path, or `--diff`.

## Key elements
- `CHROME_SOURCES`: shared layout/navigation/consent-banner/Vuetify/CSS files. They are recorded in the manifest header as the files whose change makes every capture stale.
- `git(...)`: runs git and returns trimmed output (used for `rev-parse HEAD`).
- `sweptModules()`: lists `src/modules/*` directories that have an accessibility spec at `tests/e2e/a11y.cy.ts` inside the module.
- `changedFiles()`: parses `git status --porcelain` (slicing off the 3-character status prefix). It deliberately does not use `git()`, because trimming would eat the first line's leading space.
- `runCapture(specs)`: spawns `npm run test:e2e:serial` with `E2E_SPEC` (comma-joined specs), `E2E_DESIGN_CAPTURE=true` and `ELECTRON_EXTRA_LAUNCH_ARGS=--hide-scrollbars`. It rejects on a non-zero exit code.
- `readParts()`: reads every `parts/*.jsonl` under `CAPTURE_DIR` into `DesignShot[][]`, one array per spec.
- `viewportsOf(shots)`: builds the manifest's `viewports` map (width, height, touch) for the viewport names the shots used.
- Top-level flow:
  1. Read `process.argv[2]` as the scope.
  2. Resolve specs with `scopeToSpecs`, printing a notice if the scope was widened.
  3. Wipe and recreate `CAPTURE_DIR`.
  4. Build a header (version 1, git HEAD, dirty files, timestamp, scope, chrome sources).
  5. Run the capture.
  6. Merge the parts with `mergeManifests` and write the manifest file.
  7. Print the shot and tile counts. On failure it writes the error to stderr and exits 1.

## Relationships
- `capture-scope.ts`: `scopeToSpecs` turns the scope, the swept modules, `existsSync` and the changed files into `{ specs, widened }`.
- `manifest.ts`: supplies `CAPTURE_DIR`, `mergeManifests` and the `DesignCaptureManifest` and `DesignShot` types.
- `scripts/e2e/viewports.ts`: `VIEWPORTS` and `ViewportName` give the dimensions and touch flag written into the manifest.

## Notes
- It is a live e2e run. It takes the e2e lock (`flock /tmp/claude-e2e.lock`) like any other and must not run beside Stryker. The build, demo backend (`E2E_BACKEND_PORT`) and `vite preview` (`E2E_APP_PORT`) are started by `test:e2e:serial`, not by this script.
- Each run replaces the previous one completely: `CAPTURE_DIR` is removed first, so the manifest describes exactly this run's scope.
- `--hide-scrollbars` makes scrolling pages lay out at the full viewport width, as a phone does. This is the same switch the visual suite uses.
- Each part gets its own `viewports` computed from its own shots. All parts share the same header, which `mergeManifests` then combines.
