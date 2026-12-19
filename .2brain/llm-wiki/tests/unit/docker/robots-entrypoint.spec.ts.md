---
source: tests/unit/docker/robots-entrypoint.spec.ts
source_sha256: fbd7708151ad6ff0112f83964a5f1faacd2d75627f9bec7ae84dbb648fd2f640
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-19T12:17:00.323516+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/docker/robots-entrypoint.spec.ts

## Purpose
Unit tests for the container entrypoint script `42-generate-robots.sh` and for the nginx server config that consumes its output. They check that the site is not indexed by default (`noindex` on every response, crawling allowed) and that indexing is enabled only for an explicit `true`. They also check that no nginx location drops the `X-Robots-Tag` header.

## Key elements
- `script`, `nginxConfig`: the resolved path to the shell script, and the text of the nginx config read once at load.
- `root`, `configDirectory`: temp directories used as the web root (`NGINX_HTML_ROOT`) and the nginx include folder (`NGINX_CONF_DIR`). They are created in `beforeEach` and removed in `afterEach`.
- `run(environment)`: runs the script with `sh`. The environment holds only `PATH`, the two temp-dir variables, and the given overrides. It asserts exit status 0.
- `robotsTxt()`: reads the generated robots text file from the web root.
- `robotsMap()`: reads the generated `00-robots-tag.conf`, an nginx `map` that sets `$robots_tag`.
- `countOf(header)`: counts occurrences of a string in the nginx config.
- `describe('42-generate-robots.sh')` covers:
  - **Default (off):** the map has `default "noindex, nofollow";`, and the robots output is `User-agent: *\nAllow: /\n` with no sitemap, even if `VITE_SITEMAP_URL` is set.
  - **Off values:** `false`, `FALSE`, `0`, `no`, `maybe` and empty all count as off.
  - **On values:** `true`, `TRUE`, `1`, `yes` and `on` all count as on. The map then has `default "";` and the robots output adds a `Sitemap:` line.
  - **Sitemap URL:** `VITE_SITEMAP_URL` is written as given. With indexing on but no `VITE_SITEMAP_URL`, no sitemap is named, even if `VITE_API_URL` is set.
  - **Reset:** running again without `VITE_ROBOTS_INDEX` returns the output to off.
  - **Injection:** a newline in the sitemap URL cannot add a `Disallow` rule.
- `describe('nginx.conf and the robots header')` covers:
  - **Header parity:** `add_header X-Robots-Tag $robots_tag always;` appears as many times as the `X-Content-Type-Options "nosniff"` security header, and that count is at least 6.
  - **Robots location:** the exact-match robots location serves `text/plain` with `try_files $uri =404;`, so it never falls through to the SPA fallback.

## Relationships
No graph neighbors. The file reads the entrypoint script and the nginx config directly by relative path, and spawns the script in a subprocess.

## Notes
- The tests accept `true`, `TRUE`, `1`, `yes` and `on` as on, but the entrypoint script itself isn't shown here. The header comment describes this as "only for an explicit `true`", so check the script for the exact rule.
- The header-count test is there because `add_header` doesn't inherit across nginx levels. The server and every location with its own headers must repeat the full set, or some responses lose `X-Robots-Tag`.
- The robots location check slices the config text up to the first `}`. It is a text match, not an nginx parse.
