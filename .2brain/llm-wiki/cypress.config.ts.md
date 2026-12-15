---
source: cypress.config.ts
source_sha256: 5a9121443a4350c6a9b938d03deb6fa7077449e3e18c308c3da71c33b04299c5
context_sha256: 8b29f1cdcfdaa96a35fc6da190dad9cb690e88266df9df95366c19f870845675
generated_at: 2026-12-14T09:22:14.427114+00:00
model: claude-code:claude-sonnet-5-5
---

# cypress.config.ts

## Purpose
The Cypress configuration for every suite that needs a real browser. The same specs run in two profiles: the demo backend (the default) or the real API, selected by a `liveProfile` flag that `cy.restore()` branches on. The file pins the viewport, sets retry and memory behaviour, configures the tag filter, and registers the Node-side tasks and events that specs reach through `cy.task`.

## Key elements
- **Default export (`defineConfig`)**: the Cypress config. It sets the screenshots, videos and downloads folders. The viewport comes from `VIEWPORTS.desktop`, pinned so visual baselines stay comparable.
- **`retries`**: `{ runMode: 1, openMode: 0 }`. A retry-pass is still reported through the flaky-report hook.
- **`experimentalMemoryManagement` / `numTestsKeptInMemory: 5`**: prevent V8 heap crashes in the long single-process live run.
- **`expose`**: carries the `@cypress/grep` settings (`grepTags` from `E2E_GREP_TAGS`, `grepFilterSpecs`). It also carries the design-capture mode flags `designCapture` (`E2E_DESIGN_CAPTURE`) and `designCaptureLocales` (`E2E_DESIGN_CAPTURE_LOCALES`, default `en`).
- **`setupNodeEvents`**:
  - Calls `assertLiveRateLimitStore` first, so a live run without `NODE_RATE_LIMIT_REDIS_URL` refuses to start.
  - Registers the single `before:browser:launch` handler. It composes `withWindowSize(windowFor(VIEWPORTS))` and `withDesktopPointer`.
  - Registers `before:run`, which calls `resetFlakyReport()` unless `E2E_SHARDED === 'true'`.
  - Registers `after:spec`, which calls `recordFlakyTests` and `recordSpecDuration`.
  - Builds a `sharedTasks` object whose first entry is an admin API task. The visible content ends partway through this object.
- **`hostedWebhookSink()`**: lazily starts one webhook sink on `webhookSinkPort()`. It is memoised in a module-level promise so a `cypress open` config reload does not bind the port twice.
- **Task and report-name constants**: `A11Y_REPORT_TASK`, `LAYOUT_REPORT_TASK`, `TOUCH_REPORT_TASK`, `A11Y_REPORT_DIRECTORY` (`reports/a11y`) and `TOUCH_REPORT_DIRECTORY` (`reports/touch`).
- **Module top level**: `process.loadEnvFile()` (a missing `.env` is tolerated) and `viteEnvironment = loadEnv('', cwd, '')`.

## Relationships
- `scripts/pairing/paired-backend-path.ts`: supplies `LIVE_SCENARIO_FILE`, `resolveBackendPath` and `resolveLiveResetCommand`. These read the real environment, which is why `.env` is loaded first.
- `scripts/e2e/cypress-spec-globs.ts`: supplies `ALL_SPEC_GLOBS`.
- `scripts/e2e/viewports.ts`: supplies `VIEWPORTS`, used for the config viewport and the headless window size.
- `scripts/e2e/browser-launch.ts`: supplies `windowFor`, `withWindowSize` and `withDesktopPointer` for the browser-launch handler.
- `scripts/e2e/flaky-report.ts`: supplies `flakyTestsIn`, `recordFlakyTests` and `resetFlakyReport`, used in the `before:run` and `after:spec` hooks.
- `scripts/e2e/spec-durations.ts`: supplies `recordSpecDuration`, which feeds the shard balancer's per-file weights.
- `scripts/e2e/live-rate-limit-guard.ts`: supplies `assertLiveRateLimitStore`, the startup guard for live runs.
- `scripts/e2e/ports.ts`: supplies `appOrigin`, `liveBackendPort` and `webhookSinkPort`.
- `scripts/e2e/webhook-sink.ts`: supplies `startWebhookSink`, `verifiesStandardWebhook` and the `WebhookSink` type.
- `scripts/e2e/webhook-tester.ts`: supplies `readWebhookTester`.
- `scripts/e2e/device-session.ts`: supplies `deviceLogin`, `deviceRefresh` and `deviceRequest`.
- `scripts/e2e/totp.ts`: supplies `totpCode`, `loginTotpCodeFor` and `forgetLoginCodes`.
- `scripts/e2e/declared-statuses.ts`: supplies `declaredStatuses`.
- `scripts/e2e/module-tasks.ts`: supplies `withModuleTasks`, which adds each module's own Node-side tasks to the config.
- `scripts/audit/design-manual/scripts/capture-task.ts`: supplies `recordDesignShot`, `stitchDesignCapture` and their request types, for the design-capture mode.

## Notes
- Cypress keeps only the last `before:browser:launch` handler, so every launch tweak must be composed inside the one handler.
- `@cypress/grep` v7 reads its options from `expose`, not `env`. A `CYPRESS_grepTags` variable would be silently ignored.
- The live profile runs all specs in one Cypress process against one shared backend, so it cannot be sharded the way the demo profile is.
- `results` in `after:spec` is typed as always present but is absent for a skipped spec. The code guards for this and suppresses the lint rule.
- A spec that only makes sense in one profile should start with `cy.skipUnlessLive()`, so it is not silently green in the other profile.
