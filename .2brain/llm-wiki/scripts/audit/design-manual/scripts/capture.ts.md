---
source: scripts/audit/design-manual/scripts/capture.ts
<<<<<<< HEAD
generated_at: 2026-12-14T09:27:41.776919+00:00
=======
source_sha256: 17b00e29e05478a1d8d0cc94ba33453fcaf335cbb7213c9f8075a3674d71f303
context_sha256: 7458971718feb26f7cf23803c8ed85c6f6b67cd871f45864349600d91dea75d8
generated_at: 2026-12-19T05:59:32.245774+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# scripts/audit/design-manual/scripts/capture.ts

## Purpose
<<<<<<< HEAD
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
=======
CLI entry script (`npm run audit:design:capture -- [scope]`) that photographs the app for the design review. It runs the module accessibility sweeps in capture mode through `npm run test:e2e:serial`, then merges the rows each spec wrote into a single manifest file (`manifest`) in `CAPTURE_DIR`. Each run replaces the previous one whole, and the manifest records which scope it covers.

## Key elements
- `CHROME_SOURCES`: the files behind the chrome every screen shares (layout, navigation, consent banner, Vuetify setup, `main.css`). The manifest records them as `chromeSources`.
- `git(...)`: runs git and returns trimmed output. It is used for `rev-parse HEAD`.
- `sweptModules()`: lists the modules under `src/modules` that have an accessibility sweep spec (`a11y.cy.ts` under the module's `tests/e2e` directory).
- `changedFiles()`: parses `git status --porcelain` into file paths. It deliberately doesn't use `git()`, because trimming would eat the leading space of the first status line.
- `runCapture(specs)`: spawns `npm run test:e2e:serial` with these env vars:
  - `E2E_SPEC` is the comma-joined spec list.
  - `E2E_DESIGN_CAPTURE=true` switches the specs to capture mode.
  - `ELECTRON_EXTRA_LAUNCH_ARGS=--hide-scrollbars` makes scrolling pages lay out at the full viewport width, as on a phone.
  
  It rejects with the exit code on a non-zero exit.
- `readParts()`: reads every `*.jsonl` file in `CAPTURE_DIR/parts` into arrays of `DesignShot` rows, one array per spec.
- `viewportsOf(shots)`: builds the manifest's `viewports` map (width, height, touch) from `VIEWPORTS` for the viewport names the shots used.
- Top-level flow:
  1. Read the scope from `process.argv[2]`.
  2. Resolve specs with `scopeToSpecs`. `--diff` feeds in `changedFiles()`.
  3. Print a notice if the scope was widened.
  4. Wipe and recreate `CAPTURE_DIR`.
  5. Build the manifest header: version 1, git HEAD, dirty files, timestamp, scope, chrome sources.
  6. Run the capture.
  7. Wrap each part in a manifest, merge them with `mergeManifests`, and write the manifest file (named `manifest`, JSON, 4-space indentation) into `CAPTURE_DIR`.
  8. Print the shot and tile counts.

## Relationships
- `capture-scope.ts`: `scopeToSpecs` turns the scope into spec paths. It takes the swept modules, `existsSync`, and the changed files, and returns `specs` and `widened`. `widened` triggers the "shared chrome changed, so every screen" message.
- `manifest.ts`: supplies `CAPTURE_DIR`, `mergeManifests`, and the `DesignCaptureManifest` and `DesignShot` types.
- `scripts/e2e/viewports.ts`: supplies `VIEWPORTS` and `ViewportName`. They are used to record the size and touch flag of each viewport that was captured.
- The specs run by `test:e2e:serial` are not imported here. They write the `parts/*.jsonl` files that this script reads back.

## Notes
- A capture is a live e2e run. It takes the e2e lock (`flock /tmp/claude-e2e.lock`) like any other run, and it never runs beside Stryker.
- The e2e run builds the app, starts a demo backend on `E2E_BACKEND_PORT`, and serves it with `vite preview` on `E2E_APP_PORT`.
- `CAPTURE_DIR` is removed before the run starts, so a failed run leaves no previous captures.
- On failure the script writes the error to stderr and exits with code 1.
- The script runs its logic at module top level, so importing it triggers a capture.
>>>>>>> core
