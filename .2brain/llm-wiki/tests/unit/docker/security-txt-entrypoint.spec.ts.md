---
source: tests/unit/docker/security-txt-entrypoint.spec.ts
generated_at: 2026-12-14T14:42:06.932829+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/docker/security-txt-entrypoint.spec.ts

## Purpose
Vitest unit tests for the Docker entrypoint script `docker/docker-entrypoint.d/41-generate-security-txt.sh`. They verify that generating the RFC 9116 `security.txt` file is off by default and that the two required fields (Contact and Expires) must both be present before anything is published. The `security.txt` file is the script's generated output, written into a scratch directory during tests rather than a file in the repository.

## Key elements
- `script`: resolved path to the shell script under test.
- `root`: per-test scratch web root, created with `mkdtempSync` in `beforeEach` and deleted in `afterEach`.
- `run(environment)`: runs `sh <script>` via `spawnSync` with an env containing only `PATH`, `NGINX_HTML_ROOT=root`, and the supplied variables. It asserts that the exit status is 0.
- `target()`: returns `<root>/.well-known/security.txt`, the expected output path.
- Test cases:
  - Nothing is published when unconfigured.
  - Nothing is published with `VITE_SECURITY_CONTACT` but no `VITE_SECURITY_EXPIRES`.
  - With both set, the file is exactly `Contact: …\nExpires: …\nPreferred-Languages: en\n`. A `Policy:` line is added only when `VITE_SECURITY_POLICY_URL` is set.
  - A stale file is removed when the configuration is later withdrawn (a second run with no variables).
  - A newline in a value cannot inject an extra header line. A Contact containing `\nExpires: 1999-01-01` still yields exactly one `Expires` line.

## Relationships
No graph neighbors. The file only executes the shell script above as a child process and depends on no other modules in the graph.

## Notes
- The environment is deliberately minimal (only `PATH` plus the given variables), so host environment variables cannot leak into a case.
- The script must exit 0 in every scenario, including the "publish nothing" ones.
- The injection test checks only the count of `Expires` lines. It does not assert how the script sanitizes the value.
