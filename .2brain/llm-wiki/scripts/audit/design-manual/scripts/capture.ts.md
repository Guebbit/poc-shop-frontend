---
source: scripts/audit/design-manual/scripts/capture.ts
source_sha256: 17b00e29e05478a1d8d0cc94ba33453fcaf335cbb7213c9f8075a3674d71f303
context_sha256: 7458971718feb26f7cf23803c8ed85c6f6b67cd871f45864349600d91dea75d8
generated_at: 2026-12-19T10:46:44.524101+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/audit/design-manual/scripts/capture.ts

## Purpose
A CLI script (`npm run audit:design:capture -- [scope]`) that "photographs" the app for the design review. It runs the module accessibility sweeps in capture mode through `npm run test:e2e:serial`, collects the rows each spec wrote, and merges them into a single `manifest.json` in `CAPTURE_DIR`. The scope can be empty (everything), `shell`, a module, a path, or `--diff`.

## Key elements
- `CHROME_SOURCES`: the files behind the shared chrome (layout, navigation, consent banner, Vuetify setup, `main.css`). They are recorded in the manifest as `chromeSources`. When one changes, every capture is stale.
- `git(...)`: runs git and returns trimmed output. It is used for `rev-parse HEAD`.
- `sweptModules()`: lists the `src/modules/*` directories that have a `tests/e2e/specs/a11y.cy.ts`.
- `changedFiles()`: parses `git status --porcelain` into file paths. It deliberately does not use `git()`, because trimming would eat the leading space of the first status line.
- `runCapture(specs)`: spawns `npm run test:e2e:serial` with these env vars:
  - `E2E_SPEC` (the specs, comma-joined)
  - `E2E_DESIGN_CAPTURE=true`
  - `ELECTRON_EXTRA_LAUNCH_ARGS=--hide-scrollbars`
  
  It rejects on a spawn error or a non-zero exit code.
- `readParts()`: reads every `*.jsonl` file in `CAPTURE_DIR/parts` and parses each line as a `DesignShot`. It returns one array per part file.
- `viewportsOf(shots)`: builds the manifest's `viewports` map (width, height, touch) from `VIEWPORTS` for the viewport names the shots used.
- Top-level flow:
  1. Read the scope from `process.argv[2]`.
  2. Resolve specs with `scopeToSpecs`. A `widened` result prints a notice that the shared chrome changed, so every screen is captured.
  3. Wipe and recreate `CAPTURE_DIR`.
  4. Build the manifest header: version 1, git HEAD, dirty files, timestamp, scope, chrome sources.
  5. Run the capture.
  6. Build one manifest per part, merge them with `mergeManifests`, and write `manifest.json` (4-space indent).
  7. Print the shot and tile counts. Any failure writes to stderr and exits 1.

## Relationships
- `capture-scope.ts`: provides `scopeToSpecs`. The script passes it the scope, the swept modules, `existsSync`, and the changed files (only when the scope is `--diff`). It gets back `{ specs, widened }`.
- `manifest.ts`: provides `CAPTURE_DIR`, `mergeManifests`, and the `DesignCaptureManifest` and `DesignShot` types, which define the on-disk manifest shape.
- `scripts/e2e/viewports.ts`: provides `VIEWPORTS` and `ViewportName`. They are used to record the dimensions of each viewport that appeared in the shots.

## Notes
- A capture is a live e2e run. It takes the e2e lock (`flock /tmp/claude-e2e.lock`) and must never run beside Stryker. The script itself does not take the lock; the header comment says the run does.
- Each run replaces the last one whole: `CAPTURE_DIR` is deleted before the run, so the manifest describes exactly this run's scope.
- `--hide-scrollbars` makes Electron lay out scrolling pages at the viewport's full width, as a phone does. This is the same switch the visual suite uses.
- The run is started on import and has no exported API.
