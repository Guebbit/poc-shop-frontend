---
source: tests/unit/scripts/lighthouse/audit-environment.spec.ts
<<<<<<< HEAD
generated_at: 2026-12-14T15:04:34.175653+00:00
=======
generated_at: 2026-12-19T06:44:52.274043+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# tests/unit/scripts/lighthouse/audit-environment.spec.ts

## Purpose
<<<<<<< HEAD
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
=======
Vitest unit tests for `scripts/lighthouse/audit-environment.ts`. They check that the Lighthouse audit build only bakes loopback URLs, and that the generator scripts it runs come from the container's entrypoint directory.

## Key elements
- **`auditEnvironment` tests**
  - *Points every URL at this machine*: calls `auditEnvironment(3190)`. It keeps the keys whose names end in `URL` or `SRC` (matched with the regex `/URL$|SRC$/`). It then asserts that at least one such key exists and that every value's hostname is `localhost` or `127.0.0.1`.
  - *Sends analytics to the sink port*: asserts that `VITE_FARO_URL` is `http://127.0.0.1:3190/collect` and `VITE_UMAMI_SRC` is `http://127.0.0.1:3190/script.js`.
- **`generatorScripts` test**
  - *Finds the runtime-config and security.txt generators, in order*: calls `generatorScripts('docker/docker-entrypoint.d')`. It asserts that the first two file names are `40-generate-runtime-config.sh` and `41-generate-security-txt.sh`.

## Relationships
- It imports `auditEnvironment` and `generatorScripts` from `scripts/lighthouse/audit-environment.ts`, the only module under test. The tests don't mock anything.

## Notes
- The URL test picks keys by suffix (`/URL$|SRC$/`). A new environment variable whose name ends in `URL` or `SRC` must therefore also resolve to a loopback host, or the test will fail.
- The `generatorScripts` test only checks the first two entries, so other scripts in the directory are allowed. It depends on the real `docker/docker-entrypoint.d` directory, and the path is relative to the working directory the tests run from.
- Port `3190` is just the test's sample value for the sink port.
>>>>>>> core
