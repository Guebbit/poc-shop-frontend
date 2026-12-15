---
source: docker/docker-entrypoint.d/42-generate-robots.sh
generated_at: 2026-12-14T09:23:22.014290+00:00
model: claude-code:claude-sonnet-5-5
---

# docker/docker-entrypoint.d/42-generate-robots.sh

## Purpose
A container-start entrypoint script that decides whether the deployment may be indexed by search engines. It writes two files: a `robots.txt` in the HTML root, and an nginx `map` config that supplies the value of the `X-Robots-Tag` response header. The default is "not indexable", which suits staging, forks, and previews. Design notes are in `docs/operate/environment.md#robots-and-indexing`.

## Key elements
- **Env inputs**
  - `VITE_ROBOTS_INDEX` is the switch. Values `true`, `1`, `yes`, or `on` (case-insensitive) enable indexing. Anything else, or unset, leaves it off.
  - `VITE_SITEMAP_URL` is an optional sitemap URL, used only when indexing is on.
  - `NGINX_HTML_ROOT` defaults to `/usr/share/nginx/html`.
  - `NGINX_CONF_DIR` defaults to `/etc/nginx/conf.d`.
- **`clean()`** strips control characters (`\000-\037`) from a value. A newline in an env var therefore cannot inject extra robots.txt rules.
- **`write_map()`** writes `$CONF_DIR/00-robots-tag.conf`. It contains `map $host $robots_tag { default "<value>"; }`, which gives the same value for every request.
- **Indexing OFF (default)**
  - The map value is `noindex, nofollow`.
  - The robots.txt content is `User-agent: *` / `Allow: /`.
- **Indexing ON**
  - The map value is empty, so nginx omits the header.
  - The robots.txt content is `Allow: /`, plus a `Sitemap:` line if `VITE_SITEMAP_URL` is set.

## Relationships
This file has no graph neighbors. It does not import or source other files. It only reads environment variables and writes the generated files described above.

## Notes
- **Why crawling is allowed when OFF.** A crawler that is blocked from fetching a page never sees its `noindex`, and the URL can still be listed via links elsewhere. So the script allows crawling and relies on the header.
- **File name.** The map file is named `00-` so nginx loads it before `default.conf`, which uses `$robots_tag`.
- **Empty header value.** nginx skips an `add_header` whose value is empty, so the ON case needs no separate code path in `nginx.conf`.
- **Sitemap host.** The `Sitemap:` URL may be on another host, which sitemaps.org allows. It only makes sense when the backend has its `sitemap` module.
- **When it runs.** The script regenerates both files on every container start, uses `set -eu`, and logs which mode it chose.
