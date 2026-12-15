---
source: tests/unit/scripts/lighthouse/audit-environment.spec.ts
generated_at: 2026-12-14T15:04:34.175653+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/scripts/lighthouse/audit-environment.spec.ts

## Purpose
Vitest unit tests for `scripts/lighthouse/audit-environment.ts`. They check that the Lighthouse audit build only bakes loopback URLs, and that the generator scripts it runs are the container's own entrypoint scripts.

## Key elements
- **`auditEnvironment` tests**
  - *Loopback URLs*: calls `auditEnvironment(3190)`. Every key matching the regex `/URL$|SRC$/` (i.e. ending in `URL` or `SRC`) must parse as a URL whose hostname is `localhost` or `127.0.0.1`. The test also asserts that at least one such key exists, so it can't pass vacuously.
  - *Analytics sink*: with port 3190, `VITE_FARO_URL` must equal `http://127.0.0.1:3190/collect` and `VITE_UMAMI_SRC` must equal `http://127.0.0.1:3190/script.js`.
- **`generatorScripts` test**: calls `generatorScripts('docker/docker-entrypoint.d')` and takes the basename of each returned path. The first two names must be, in order, `40-generate-runtime-config.sh` and `41-generate-security-txt.sh`.

## Relationships
- Imports `auditEnvironment` and `generatorScripts` from `scripts/lighthouse/audit-environment.ts`, the only module under test.

## Notes
- The loopback check is key-name based (`/URL$|SRC$/`). A new environment variable whose name doesn't end in `URL` or `SRC` won't be covered.
- The generator test only checks the first two entries, so extra scripts after them are allowed.
- The generator test uses a relative directory path (`docker/docker-entrypoint.d`), so it depends on how that path is resolved at test time.
