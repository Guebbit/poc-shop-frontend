---
source: docker-compose.yml
source_sha256: a6518316e70e1272be087892a7fc7ca573ffe64e09413a910d8cf350ff278159
<<<<<<< HEAD
context_sha256: ed2823e807a8c5ed08ab3769729a81c984be52dcbee9fc95232d701c3e4f6ff6
generated_at: 2026-12-14T09:22:44.808933+00:00
=======
context_sha256: d6f24c5e6b5cd123eb6894fa93deb9472edd8dbc9449ba12ba58f36ff4dc7cea
generated_at: 2026-12-19T05:56:42.898917+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# docker-compose.yml

## Purpose
<<<<<<< HEAD
Local-development Docker Compose configuration for the frontend repo. It defines two services: `app`, the Vue/Vite dev server, and `docs`, a VitePress static site served by Nginx.

## Key elements
- **`app` service**
  - Built from `docker/Dockerfile`, with `restart: unless-stopped`.
  - Publishes `${VITE_APP_PORT:-8080}` on the same port inside and outside the container. `vite.config.ts` reads this variable.
  - Sets only the pairing-critical environment variables: `NODE_ENV=development`, `VITE_APP_PORT`, `VITE_API_URL` (default `http://localhost:3000`) and `VITE_API_SSE` (default `http://localhost:3000/observability/events`).
  - Bind-mounts the repo at `/app` (`:Z`) and adds an anonymous volume at `/app/node_modules`.
  - Runs `npm run dev -- --host 0.0.0.0` through `sh -c`.
- **`docs` service**
  - Built from `docker/Dockerfile.docs`.
  - Gets the repo's `.git` through the named build context `additional_contexts: gitdir: .git`, so the docs build can read history for "last updated" dates.
  - Publishes `${VITE_DOCS_PORT:-8090}` on container port 80.

## Relationships
- `docker-compose.production.yml` is the production counterpart to this dev configuration. The file here doesn't show how the two interact.
- `github/actions/paired-backend/action.yml` is a graph neighbor. The comments here mention a "paired backend", which owns host ports 3000-3099, with its docs on 3090. The `VITE_API_URL` and `VITE_API_SSE` defaults point at `localhost:3000`.

## Notes
- **Don't add other variables to `environment:`.** Vite's `loadEnv` applies `process.env` after the `.env` files, so anything listed there overrides `.env` and can no longer be changed by editing it. Faro, Umami, locales and debug flags reach the app through the bind-mounted `.env` instead.
- **Stale `node_modules`.** The anonymous `/app/node_modules` volume is populated from the image once, when it is first created. After a dependency change, rebuilding the image alone leaves the old install in place. Vite then fails with `Cannot find package 'x' imported from vite.config.ts`. Use `npm run compose:rebuild`, which passes `down -v`, rather than `compose:restart`.
- **`--host 0.0.0.0` is set in compose, not in the `dev` script.** Vite binds 127.0.0.1 by default, which makes the published port unreachable from a container. Keeping the flag out of the script avoids exposing the host-run dev server to the LAN.
- **Host-port block.** This repo uses 8080-8099 (app 8080, docs 8090). The paired backend uses 3000-3099.
- **Docs build requirement.** Build from a checkout whose `.git` is a directory. In a linked worktree `.git` is a pointer file, so the `gitdir` context won't work.
=======
Development Docker Compose configuration for the frontend. It defines two services: `app`, the Vue/Vite dev server, and `docs`, a VitePress static site served by Nginx.

## Key elements
- **`app` service**
  - Built from `docker/Dockerfile` with the repo root as context, and set to `restart: unless-stopped`.
  - Publishes `${VITE_APP_PORT:-8080}` on the same port inside and outside the container.
  - Sets only `NODE_ENV=development`, `VITE_APP_PORT`, `VITE_API_URL` (default `http://localhost:3000`) and `VITE_API_SSE` (default `http://localhost:3000/observability/events`) under `environment:`.
  - Bind-mounts the repo at `/app` (`:Z`) and keeps an anonymous volume at `/app/node_modules`.
  - Runs `npm run dev -- --host 0.0.0.0` through `sh -c`.
- **`docs` service**
  - Built from `docker/Dockerfile.docs`.
  - Gets `.git` through `additional_contexts: gitdir: .git`, because the docs build reads git history for "last updated" dates.
  - Maps host `${VITE_DOCS_PORT:-8090}` to container port 80.

## Relationships
- `docker-compose.production.yml` is the production counterpart to this dev stack. Both configure the same frontend, so a change to services or ports here may need a matching change there.
- `github/workflows/image-scan.yml` is linked in the dependency graph. Nothing in this file refers to it directly.

## Notes
- **Do not add other variables to `app.environment`.** Compose `environment:` values become `process.env`, and Vite's `loadEnv` applies `process.env` after the `.env` files. Anything listed there would override `.env` and could no longer be changed by editing it. Faro, Umami, locales and debug flags reach the app through the bind-mounted `.env`.
- **Stale `node_modules` volume.** The anonymous volume is filled from the image only once, when it is first created. After a dependency change, rebuilding the image alone leaves the old install in place. Vite then fails with errors like `Cannot find package 'x' imported from vite.config.ts`. Use `npm run compose:rebuild`, which runs `down -v`. `compose:restart` is not enough.
- **`--host 0.0.0.0` is set here and not in the `dev` script.** Vite binds to 127.0.0.1 by default, which makes the published port unreachable from the host. Keeping the flag out of the script avoids exposing the server to the LAN when running outside Docker.
- **Docs build needs a real `.git` directory.** Build from a checkout whose `.git` is a directory, not a linked worktree, where `.git` is a pointer file.
- **Port allocation.** The host-port block 8080-8099 belongs to this repo. The paired backend owns 3000-3099 and serves its own docs on 3090.
>>>>>>> core
