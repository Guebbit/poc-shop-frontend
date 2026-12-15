---
source: scripts/lighthouse/build.ts
source_sha256: bbd827e5661cc045ffc0b7a0e9e2627818e7ff839828dbecbd3c424d3ce2575c
context_sha256: 6bd15f935158a826a3519c64a0422570b06540ebe743a115f296914e30ab5e43
generated_at: 2026-12-14T09:43:28.156432+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/lighthouse/build.ts

## Purpose
A `tsx` script that produces everything the Lighthouse audit serves: a production Vite build in `AUDIT_BUILD_DIR` (`dist-lighthouse`), plus the files a container normally writes at start. It runs the real production generator scripts so Lighthouse audits exactly what production serves, with no second copy of the key whitelist. It uses a dedicated build rather than `build:e2e`, because `build:e2e` turns response validation on, which would be measured as app cost.

## Key elements
- **`.env` loading**: `process.loadEnvFile()` runs first, because the ports below come from it. A missing `.env` is ignored (CI passes env directly).
- **`environment`**: `process.env` merged with `auditEnvironment(analyticsSinkPort())`. It is shared by every child process.
- **Vite build**: `execFileSync` runs the local vite binary with `build --outDir AUDIT_BUILD_DIR`, using the merged environment and inherited stdio.
- **Generator loop**: for each script from `generatorScripts('docker/docker-entrypoint.d')`, it runs `sh <script>` with `NGINX_HTML_ROOT` set to `AUDIT_BUILD_DIR` and `NGINX_CONF_DIR` set to a scratch temp directory.

## Relationships
- `scripts/e2e/ports.ts`: supplies `analyticsSinkPort()`, which is passed to `auditEnvironment`.
- `scripts/lighthouse/audit-environment.ts`: supplies `AUDIT_BUILD_DIR`, `auditEnvironment()` and `generatorScripts()`.

## Notes
- The nginx config directory is created with `mkdtempSync` under the OS temp dir (`lighthouse-nginx-*`). It exists only so the generators that write an nginx include have somewhere to write, since no nginx reads it.
- The script has no exports. All work happens at module load, and any failing child process throws, because `execFileSync` throws on a non-zero exit.
- The vite binary is called locally as `entry-chunk-budget.spec.ts` does.
