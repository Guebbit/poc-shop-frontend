---
source: docker/docker-entrypoint.d/41-generate-security-txt.sh
generated_at: 2026-12-14T09:23:09.501687+00:00
model: claude-code:claude-sonnet-5-5
---

# docker/docker-entrypoint.d/41-generate-security-txt.sh

## Purpose
A container entrypoint script that generates a `security.txt` file (RFC 9116) under the web root's `.well-known` directory from environment variables each time the container starts. Publishing is opt-in: unless both a contact and an expiry are configured, no file is written and nginx answers 404 for that path, so a fork never advertises someone else's security contact. It runs at container runtime rather than build time, like `config.js`.

## Key elements
- `HTML_ROOT` / `TARGET_DIR` / `TARGET_FILE`: output location, `NGINX_HTML_ROOT` (default `/usr/share/nginx/html`) plus `/.well-known/security.txt`.
- `clean()`: prints its argument with control characters (`\000-\037`) stripped, so an env var containing a newline can't inject extra header lines.
- Inputs (all passed through `clean`):
  - `VITE_SECURITY_CONTACT` (required)
  - `VITE_SECURITY_EXPIRES` (required; used as written, so the operator must supply an ISO 8601 date-time)
  - `VITE_SECURITY_POLICY_URL` (optional)
- Stale-file removal: `rm -f` on the target file on every start, so the file never outlives the configuration that produced it.
- Early exit: if `CONTACT` or `EXPIRES` is empty, it logs that the file is not published and exits 0.
- Output: `Contact:` and `Expires:` lines, `Policy:` only if a policy URL is set, and always `Preferred-Languages: en`.

## Relationships
No graph neighbors. The script's comments refer to an nginx `location` block for the well-known path, which supplies the 404 when the file is absent, and to `config.js` as a comparable runtime-generated file. Neither is in the dependency graph.

## Notes
- Runs with `set -eu`, so unset variables are errors. Optional inputs use `${VAR:-}` defaults.
- Expires is not validated or reformatted, so a malformed date is published as given.
- The `41-` prefix determines ordering among scripts in `docker-entrypoint.d`.
- Only control characters are stripped. Spaces and other characters in the values are kept.
