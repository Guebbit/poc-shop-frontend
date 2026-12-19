---
source: docker/docker-entrypoint.d/42-generate-robots.sh
generated_at: 2026-12-19T10:43:40.046082+00:00
model: claude-code:claude-sonnet-5-5
---

# docker/docker-entrypoint.d/42-generate-robots.sh

## Purpose
A container-start script that decides whether the deployment may be indexed by search engines. It writes two artifacts: a `robots.txt` in the nginx HTML root, and an nginx `map` file that sets the value of the `X-Robots-Tag` response header. The default is "not indexable", which suits staging, forks and previews. Design notes are in `docs/operate/environment.md#robots-and-indexing`.

## Key elements
- **Inputs (env vars):**
  - `VITE_ROBOTS_INDEX`: indexing is on only if it is `true`, `1`, `yes` or `on`, case-insensitive. Anything else, including unset, means off.
  - `VITE_SITEMAP_URL`: optional sitemap URL, used only when indexing is on.
  - `NGINX_HTML_ROOT`: defaults to `/usr/share/nginx/html`.
  - `NGINX_CONF_DIR`: defaults to `/etc/nginx/conf.d`.
- **`clean()`:** strips control characters (`\000-\037`) from a value, so a newline in an env var cannot inject a rule into the generated robots file.
- **`write_map()`:** writes `$CONF_DIR/00-robots-tag.conf`. It contains `map $host $robots_tag { default "<value>"; }`, which gives the same value for every request.
- **Indexing OFF (default):**
  - The map value is `noindex, nofollow`.
  - The robots file is `User-agent: *` / `Allow: /`.
  - The script logs that every response will say noindex.
- **Indexing ON:**
  - The map value is empty.
  - The robots file has `User-agent: *` / `Allow: /`, plus a `Sitemap:` line if `VITE_SITEMAP_URL` is set.
  - The script logs that indexing is on.

## Relationships
No graph neighbors. It communicates with nginx only through the files it writes: the generated map file defines `$robots_tag`, which, according to the script's comments, is used by nginx's `default.conf`. That file is not shown here.

## Notes
- **Why crawling is allowed when indexing is off:** a `Disallow: /` would stop crawlers from fetching pages, so they would never see the `noindex` header. The URL could still be listed from external links. Readable `noindex` is the approach Google documents for keeping a whole site out of search results.
- **File name:** the `00-` prefix makes nginx load the map before `default.conf`, which depends on the variable it defines.
- **Empty header value:** nginx omits an `add_header` whose value is empty. This lets the "on" case use the same nginx config with no extra code path.
- **When it runs:** on every container start, so changing the env vars and restarting is enough to flip the behavior.
- **Sitemap on another host:** `VITE_SITEMAP_URL` may point to another host. The comments say only a backend with its `sitemap` module serves a sitemap, and that sitemaps.org permits cross-host `Sitemap:` lines.
- **Shell options:** it runs with `set -eu`, so any failure aborts the script.
