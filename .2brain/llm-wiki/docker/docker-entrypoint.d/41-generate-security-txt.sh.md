---
source: docker/docker-entrypoint.d/41-generate-security-txt.sh
generated_at: 2026-12-19T10:43:26.638521+00:00
model: claude-code:claude-sonnet-5-5
---

# docker/docker-entrypoint.d/41-generate-security-txt.sh

## Purpose
A container entrypoint script that writes an RFC 9116 security.txt file, served at the `/.well-known/` path, from environment variables each time the container starts. It is off by default, so a fork never publishes someone else's security contact. It runs at container runtime, not build time, like `config.js`.

## Key elements
- **`HTML_ROOT` / `TARGET_DIR` / `TARGET_FILE`**: The web root is `NGINX_HTML_ROOT`, defaulting to `/usr/share/nginx/html`. The output goes in the `.well-known` subdirectory of that root, in a file named `security.txt`.
- **`clean()`**: Prints its argument with control characters (octal `\000`–`\037`) removed. This keeps each value on one line, so a newline in an env var can't inject extra header lines.
- **Inputs**:
  - `VITE_SECURITY_CONTACT` (required)
  - `VITE_SECURITY_EXPIRES` (required)
  - `VITE_SECURITY_POLICY_URL` (optional)
- **Stale-file removal**: The script runs `rm -f` on the target before doing anything else, so a file from an earlier start doesn't outlive the config that produced it.
- **Gate**: If `CONTACT` or `EXPIRES` is empty, the script logs that the file is not published and exits 0.
- **Output**:
  - `Contact:` and `Expires:` are always written.
  - `Policy:` is written only if a policy URL is set.
  - `Preferred-Languages: en` is always written.

## Relationships
No graph neighbors. The script's comments say that when no file is written, nginx answers 404 through its own location block for this path. That config isn't part of this file.

## Notes
- Uses `set -eu` with POSIX `sh`.
- `Expires` is passed through as written. The operator must supply an ISO 8601 date-time, and the script doesn't validate it.
- Only control characters are stripped. No other validation is done on the values.
- The script always exits 0 whether or not it publishes a file.
- Its `41-` prefix places it among the other numbered `docker-entrypoint.d` scripts, which the standard nginx image entrypoint runs in order.
