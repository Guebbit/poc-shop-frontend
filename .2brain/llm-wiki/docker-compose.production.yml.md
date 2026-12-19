---
source: docker-compose.production.yml
<<<<<<< HEAD
generated_at: 2026-12-14T09:22:32.164733+00:00
=======
generated_at: 2026-12-19T05:56:30.719744+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# docker-compose.production.yml

## Purpose
<<<<<<< HEAD
Production Docker Compose stack for the frontend. It builds the static Vite bundle and serves it with nginx, in contrast to `docker-compose.yml`, which is the development stack (bind-mounted working tree plus Vite dev server). Run with `docker compose -f docker-compose.production.yml up -d --build`.

## Key elements
- **`frontend` service** is the only service. It builds from `docker/Dockerfile.production` with context `.`.
- **Build arg `VITE_APP_BASE_URL`** (default `/`) is the only value baked in at build time, because Vite embeds it in asset URLs.
- **`environment:` block** holds the runtime configuration. An entrypoint script writes it into a `config.js` at every container start, so changing a value needs `up -d`, not a rebuild. It covers:
  - **API:** `VITE_API_URL` (required, enforced with `:?`), `VITE_API_SSE`, `VITE_AXIOS_TIMEOUT`.
  - **Locale:** `VITE_APP_DEFAULT_LOCALE` and `VITE_APP_FALLBACK_LOCALE`, both defaulting to `en`.
  - **Logging:** `VITE_APP_LOG_LEVEL`, defaulting to `warn`.
  - **App limits and features:** `VITE_MAX_UPLOAD_BYTES` (default 5 MiB), `VITE_CART_STOCK_POLL_SECONDS` (off unless set), `VITE_TOURS_ENABLED`.
  - **Telemetry (optional):** the Faro (`VITE_FARO_*`) and Umami (`VITE_UMAMI_*`) variables. An unset value disables the integration.
  - **Helpdesk:** `VITE_ZAMMAD_URL`. Staff see a "Helpdesk" link only when it is set.
  - **Security contact:** `VITE_SECURITY_CONTACT`, `VITE_SECURITY_EXPIRES` and `VITE_SECURITY_POLICY_URL`. A security.txt is published only when both CONTACT and EXPIRES are set.
  - **Search indexing:** `VITE_ROBOTS_INDEX` (on only if `true`) and `VITE_SITEMAP_URL`.
- **Hardening:** `read_only: true`, `cap_drop: [ALL]`, `no-new-privileges:true`, and a `/tmp` tmpfs (`mode=1777,size=16m,noexec,nosuid`). The tmpfs holds nginx pid and temp files and `/tmp/runtime`, where the entrypoint writes its generated config. The comments tie these to the CIS Docker Benchmark and note that the image runs as uid 101 (`nginx-unprivileged`).
- **`restart: unless-stopped`**.
- **Port mapping** is `127.0.0.1:${FRONTEND_PORT:-8080}:8080`.

## Relationships
- **`docker-compose.yml`** is the development counterpart. The two files are meant to be used separately.
- **`SECURITY.md`** and the `VITE_SECURITY_*` variables are linked by topic. The variables control publication of the security contact file.
- **`index.html`** is a neighbor in the dependency graph, but this file does not say how the two interact.
- **`github/workflows/ci.yml`** and **`github/actions/paired-backend/action.yml`** are neighbors in the graph. The compose file itself does not reference them. The comments only say the API is run separately, from its own repository's compose file.

## Notes
- Values come from a `.env` file beside this one or from the shell. `VITE_API_URL` has no default: the `:?` form stops the container's start-up if it is unset.
- The port is bound to loopback only. TLS must be terminated by a reverse proxy in front, because the API sets authentication cookies that must not travel over plain HTTP. The container listens on 8080 because uid 101 cannot bind ports below 1024.
- The API is deliberately not a service here. The frontend and API deploy independently, and the link between them is `VITE_API_URL` plus the API's published OpenAPI contract. To rehearse a full deploy locally, start the API's own `docker-compose.production.yml` first, then build this with `VITE_API_URL=http://localhost:3000`.
=======
Production Docker Compose stack for the frontend. It builds the static bundle and serves it with nginx, in contrast to `docker-compose.yml`, which is the development stack (bind-mounted working tree and the Vite dev server). Run it with `docker compose -f docker-compose.production.yml up -d --build`.

## Key elements
- **`frontend` service**: the only service. It builds from a production Dockerfile with the repo root as context.
- **Build arg `VITE_APP_BASE_URL`** (default `/`): the only value baked into the image at build time, because Vite writes it into asset URLs.
- **`environment:` block**: all other `VITE_*` settings. They are interpolated from `.env` or the shell, and the image's entrypoint scripts write them into `/config.js` at each container start. Changing one needs `up -d`, not a rebuild.
  - `VITE_API_URL` is required (`${VITE_API_URL:?set VITE_API_URL}`).
  - Other settings are optional with defaults: locales (`en`), log level (`warn`), axios timeout (30000), max upload bytes (5242880), and `VITE_API_SSE`.
  - Optional telemetry (Faro, Umami) and tours settings are disabled when unset.
  - `VITE_SECURITY_*` settings publish `/.well-known/security.txt`, and only when both CONTACT and EXPIRES are set.
  - `VITE_ROBOTS_INDEX` and `VITE_SITEMAP_URL` control search indexing. Indexing is off unless the value is `true`.
- **Hardening**: `read_only: true`, `cap_drop: [ALL]`, `no-new-privileges:true`, and a `/tmp` tmpfs (16m, `noexec,nosuid`). The tmpfs holds nginx's pid and temp files and `/tmp/runtime`, where the entrypoint writes `config.js`.
- **`restart: unless-stopped`**.
- **Port mapping**: `127.0.0.1:${FRONTEND_PORT:-8080}:8080`.

## Relationships
- `docker-compose.yml`: the development counterpart. The two are meant for different purposes, and this file does not extend it.
- `README.md`, `index.html`, and the `github/` files (`workflows/ci.yml`, `workflows/release.yml`, `workflows/image-scan.yml`, `dependabot.yml`) are graph neighbors. This file's content doesn't show how they use it.
- The API is deliberately not a service here. The link to the API is `VITE_API_URL` plus the API's published OpenAPI contract. To rehearse a deployment locally, start the API's own `docker-compose.production.yml` first, then build this with `VITE_API_URL=http://localhost:3000`.

## Notes
- The port is bound to loopback only. Put a TLS-terminating reverse proxy in front, because the API sets authentication cookies that must not cross plain HTTP.
- The container port is 8080 because the image runs as uid 101 (`nginx-unprivileged`), which can't bind ports below 1024.
- Anything that must be writable at runtime has to live under the tmpfs, since the root filesystem is read-only.
- The `:?` form on `VITE_API_URL` makes the container's start-up fail when it is unset. This avoids shipping an app pointed at the wrong API.
>>>>>>> core
