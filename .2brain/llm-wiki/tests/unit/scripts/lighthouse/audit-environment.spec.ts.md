---
source: tests/unit/scripts/lighthouse/audit-environment.spec.ts
generated_at: 2026-12-19T12:29:18.298690+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/scripts/lighthouse/audit-environment.spec.ts

## Purpose
Vitest unit tests for `scripts/lighthouse/audit-environment.ts`. They check that the Lighthouse audit build bakes only loopback URLs and that it finds the container's own generator scripts.

## Key elements
- **`auditEnvironment` describe block**
  - *points every URL at this machine*: calls `auditEnvironment(3190)`. It keeps every entry whose key ends in `URL` or `SRC` (matched by the regex `/URL$|SRC$/`), then parses each value with `new URL(...)`. It asserts that at least one such URL exists and that every hostname is `localhost` or `127.0.0.1`.
  - *sends analytics to the sink port*: asserts `VITE_FARO_URL` is `http://127.0.0.1:3190/collect` and `VITE_UMAMI_SRC` is `http://127.0.0.1:3190/script.js`.
- **`generatorScripts` describe block**
  - *finds the runtime-config and security.txt generators, in order*: calls `generatorScripts('docker/docker-entrypoint.d')`. It asserts the first two basenames are `40-generate-runtime-config.sh` and `41-generate-security-txt.sh`, in that order.

## Relationships
Imports `auditEnvironment` and `generatorScripts` from `scripts/lighthouse/audit-environment.ts` and tests only those two exports.

## Notes
- The `/URL$|SRC$/` key filter means the loopback check covers only environment keys with those suffixes. A new variable with a different suffix would not be checked.
- The generator test checks only the first two entries (`slice(0, 2)`), so extra scripts after them would not fail it.
- The port passed to `auditEnvironment` is the "sink port". The tests use 3190 and expect it in the analytics URLs.
- The `generatorScripts` test uses a relative path, `docker/docker-entrypoint.d`, so it depends on the working directory when the test runs.
