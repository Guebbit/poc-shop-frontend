---
source: docker-compose.production.yml
source_sha256: 7686a8ccd25cf8e50bbea9b7218db546c45cdb59d44af2577a3d1b6e78c86a41
context_sha256: cae7ab42318243de26331e7fecf74a4d7d26e6657e979f7a3e9dff48efc371c2
generated_at: 2026-12-19T10:42:49.748644+00:00
model: claude-code:claude-sonnet-5-5
---

# docker-compose.production.yml

## Purpose
Compose file for the production frontend stack. It builds the static bundle and serves it with nginx, unlike the development `docker-compose.yml`, which bind-mounts the working tree and runs the Vite dev server. It defines one image that is configured when the container starts, not at build time.

## Key elements
- **`frontend` service**: the only service. It builds from `docker/Dockerfile.production` with the repo root as context.
- **Build arg `VITE_APP_BASE_URL`** (default `/`): the only build-time value, because Vite bakes it into asset URLs.
- **`environment:` block**: runtime `VITE_*` settings that the entrypoint scripts in `docker/docker-entrypoint.d/` write into `/config.js` at each container start. Changing one needs `up -d`, not a rebuild. Groups:
  - **API**: `VITE_API_URL` (required, uses `:?`), `VITE_API_SSE`.
  - **Locale**: `VITE_APP_DEFAULT_LOCALE` and `VITE_APP_FALLBACK_LOCALE` (both default `en`).
  - **App behavior**: `VITE_APP_LOG_LEVEL` (default `warn`), `VITE_AXIOS_TIMEOUT` (30000), `VITE_MAX_UPLOAD_BYTES` (5242880), `VITE_CART_STOCK_POLL_SECONDS` (off unless set), `VITE_TOURS_ENABLED`.
  - **Telemetry** (optional; unset disables the integration): `VITE_FARO_*`, `VITE_UMAMI_*`.
  - **Integrations**: `VITE_ZAMMAD_URL` (shows a staff "Helpdesk" link only when set).
  - **Security and indexing**: `VITE_SECURITY_CONTACT`, `VITE_SECURITY_EXPIRES` and `VITE_SECURITY_POLICY_URL` configure a security contact file served by the app, which is published only when both CONTACT and EXPIRES are set. `VITE_ROBOTS_INDEX` and `VITE_SITEMAP_URL` control search indexing, which stays off unless `VITE_ROBOTS_INDEX` is `true`.
- **Hardening**: `read_only: true`, `cap_drop: [ALL]`, `no-new-privileges:true`, and a `/tmp` tmpfs (16m, `noexec,nosuid`, mode 1777). The tmpfs holds nginx's pid and temp files and `/tmp/runtime`, where the entrypoint writes `config.js`. The image runs as uid 101 (`nginx-unprivileged`).
- **Port mapping**: `127.0.0.1:${FRONTEND_PORT:-8080}:8080`, bound to loopback only.
- **`restart: unless-stopped`**.

## Relationships
- The API's own production compose file, in a separate repository, is deliberately not included. The two connect only through `VITE_API_URL` and the API's OpenAPI contract.
- Of the listed neighbors, the file's content shows no direct interaction with `README.md`, `SECURITY.md`, `github/workflows/ci.yml` or `index.html`. `SECURITY.md` is thematically related through the security contact variables.

## Notes
- Usage:
  - Start with `docker compose -f docker-compose.production.yml up -d --build`.
  - Follow logs with `docker compose -f docker-compose.production.yml logs -f frontend`.
- Put variables in a `.env` file beside this one, which compose interpolates automatically, or export them in the shell.
- `VITE_API_URL` has no default. If it is unset, the container fails to start instead of shipping an app pointed at the wrong API.
- The port is loopback-only on purpose. Terminate TLS in a reverse proxy in front of it, because the API sets authentication cookies that must not cross a plain-HTTP hop. The container listens on 8080 because uid 101 cannot bind ports below 1024.
- To rehearse a full deployment locally, start the API's production compose first, then build this stack with `VITE_API_URL=http://localhost:3000`.
