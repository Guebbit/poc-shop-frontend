---
source: tests/unit/docker/security-txt-entrypoint.spec.ts
generated_at: 2026-12-19T12:17:21.088674+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/docker/security-txt-entrypoint.spec.ts

## Purpose
Vitest unit tests for the Docker entrypoint script `docker/docker-entrypoint.d/41-generate-security-txt.sh`. They check that publication of a `security.txt` file is off by default and is gated on the two fields RFC 9116 requires (Contact and Expires).

## Key elements
- `script`: resolved path to the shell script under test.
- `root`: a throwaway web root created with `mkdtempSync` in `beforeEach` and removed in `afterEach`.
- `run(environment)`: runs the script with `sh` via `spawnSync`. The environment contains only `PATH`, `NGINX_HTML_ROOT` (set to the scratch root) and the variables passed in. It asserts exit status 0.
- `target()`: returns `<root>/.well-known/security.txt`, the file the script writes.
- Test cases:
  - Nothing is published when unconfigured.
  - Nothing is published with `VITE_SECURITY_CONTACT` but no `VITE_SECURITY_EXPIRES`.
  - With both set, the file is exactly `Contact: ...\nExpires: ...\nPreferred-Languages: en\n`. `Policy:` appears only when `VITE_SECURITY_POLICY_URL` is set.
  - A previously written file is removed when a later run has no configuration.
  - A newline inside a value cannot inject an extra header line. The test checks that only one line starts with `Expires`.

## Relationships
No dependency-graph neighbors. The test only interacts with the shell script through a child process, and it does not import the script.

## Notes
- The script is run with a minimal environment, so only the variables a test passes are visible to it.
- The script must exit 0 in every scenario, including the ones where it publishes nothing.
- The script path is resolved relative to `__dirname`, three levels up from the test file.
