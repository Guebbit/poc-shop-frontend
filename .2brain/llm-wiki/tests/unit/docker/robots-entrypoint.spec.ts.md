---
source: tests/unit/docker/robots-entrypoint.spec.ts
generated_at: 2026-12-14T14:41:46.010023+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/docker/robots-entrypoint.spec.ts

## Purpose
Vitest spec for the container's robots handling. It checks that the `42-generate-robots.sh` entrypoint script writes the right robots file and nginx `map`, and that the nginx server config applies the result everywhere. The site is non-indexable by default and indexable only when explicitly enabled.

## Key elements
- `script`, `nginxConfig`: path to the entrypoint script, and the text of the nginx server config read once at load.
- `root`, `configDirectory`: scratch directories created in `beforeEach` (`NGINX_HTML_ROOT` and `NGINX_CONF_DIR`) and removed in `afterEach`.
- `run(environment)`: runs the script with `sh`. The environment contains only `PATH`, the two scratch dirs and the given variables. It asserts exit status 0.
- `robotsTxt()`, `robotsMap()`: read the generated robots file and `00-robots-tag.conf`.
- `countOf(header)`: counts occurrences of a string in the nginx config.
- `describe('42-generate-robots.sh')` cases:
  - Default: the map has `default "noindex, nofollow";` and the robots file is `User-agent: *\nAllow: /\n` with no sitemap, even if `VITE_SITEMAP_URL` is set.
  - Off values: `false`, `FALSE`, `0`, `no`, `maybe` and the empty string all count as off.
  - On values: `true`, `TRUE`, `1`, `yes`, `on` give `default "";` and add a `Sitemap:` line.
  - `VITE_SITEMAP_URL` is written as given. With indexing on but no `VITE_SITEMAP_URL`, no sitemap is named, even if `VITE_API_URL` is set.
  - Re-running without `VITE_ROBOTS_INDEX` reverts to noindex.
  - A newline in the sitemap URL cannot inject a `Disallow` rule.
- `describe('nginx.conf and the robots header')` cases:
  - `add_header X-Robots-Tag $robots_tag always;` appears as often as the `X-Content-Type-Options "nosniff"` security header, which must appear at least 6 times.
  - The `location = /robots.txt` block serves `text/plain` with `try_files $uri =404;`, never the SPA fallback.

## Relationships
No graph neighbors. It reads two files directly from disk: the entrypoint script (executed) and the nginx config (text-matched).

## Notes
- The script runs in a minimal environment, so only variables passed to `run` reach it.
- The nginx checks are text-based, not a real nginx run. Because `add_header` does not inherit across levels, each block that sets security headers must also set `X-Robots-Tag`; the equal-count assertion enforces this.
- The robots location check slices the config up to the first `}` after `location = /robots.txt`, so it depends on that block's formatting.
