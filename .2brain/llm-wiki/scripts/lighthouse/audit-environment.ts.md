---
source: scripts/lighthouse/audit-environment.ts
source_sha256: 40f4bec505afdf005d263481abc1bd5a9da445bffaaca09bcf38fe04151830ef
context_sha256: c3da870b60f22f44b7c3ab09fbc37ec8a03616785d156704101603c98bb773f0
generated_at: 2026-12-14T09:43:04.140901+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/lighthouse/audit-environment.ts

## Purpose
Defines what the Lighthouse audit build is given: the environment variables (all URLs pointing at loopback) and the list of container-start generator scripts to run. It is split out of `build.ts` so the unit suite can import it without pulling in the build itself.

## Key elements
- `AUDIT_BUILD_DIR` — the audit build's output folder name, `'dist-lighthouse'` (gitignored).
- `auditEnvironment(sinkPort)` — returns a `Record<string, string>` of env vars for the build and generators. It sets:
  - `VITE_API_URL` to `backendOrigin()`.
  - `VITE_TOURS_ENABLED` to `'false'`.
  - `VITE_FARO_URL` to `sinkCollectUrl(sinkPort)`.
  - `VITE_UMAMI_SRC` to `sinkScriptUrl(sinkPort)`.
  - `VITE_UMAMI_WEBSITE_ID` to the fixed demo id.
  - `VITE_ROBOTS_INDEX` to `'true'`.
  - `VITE_SITEMAP_URL` to `${backendOrigin()}/sitemap/index.xml`.
- `generatorScripts(directory)` — reads `directory` (meant to be `docker/docker-entrypoint.d`), keeps files matching `-generate-*.sh`, sorts them, and returns their full paths in run order.
- `DEMO_UMAMI_WEBSITE_ID` (private) — the fixed demo Umami website id from `.env-example`, so the tracker has an id to work with.

## Relationships
- `scripts/e2e/ports.ts` — supplies `backendOrigin()` for the API and sitemap URLs.
- `scripts/lighthouse/analytics-sink.ts` — supplies `sinkCollectUrl` and `sinkScriptUrl`, which point the Faro and Umami settings at the local sink.
- `scripts/lighthouse/build.ts` — the build this module was split out of, per the header comment.
- `tests/unit/scripts/lighthouse/audit-environment.spec.ts` — the unit spec for this file.

## Notes
- The returned environment overrides whatever a developer's `.env` bakes in. Because every URL is loopback, the audit shows nothing depends on an outside host.
- `VITE_ROBOTS_INDEX` and `VITE_SITEMAP_URL` are read by `docker/docker-entrypoint.d/42-generate-robots.sh`.
- Generator order comes from the lexical sort of filenames, so the numeric prefixes (e.g. `42-`) determine the run order.
