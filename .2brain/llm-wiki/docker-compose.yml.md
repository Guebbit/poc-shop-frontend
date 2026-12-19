---
source: docker-compose.yml
source_sha256: a6518316e70e1272be087892a7fc7ca573ffe64e09413a910d8cf350ff278159
context_sha256: d765495ae9bba8e27482b529b89139cfe6f514681e5b052ea6a6233f9a2fa617
generated_at: 2026-12-19T10:43:02.706560+00:00
model: claude-code:claude-sonnet-5-5
---

# docker-compose.yml

## Purpose
Defines the Docker Compose setup for the frontend project. It runs two services: a Vue/Vite dev server (`app`) and a VitePress documentation site served by Nginx (`docs`).

## Key elements
- **`app` service**
  - Built from `docker/Dockerfile` with the repo root as context. Restarts `unless-stopped`.
  - Publishes `${VITE_APP_PORT:-8080}` on the same port inside and outside the container. `vite.config.ts` reads this variable.
  - `environment:` sets only `NODE_ENV=development`, `VITE_APP_PORT`, `VITE_API_URL` (default `http://localhost:3000`) and `VITE_API_SSE` (default `http://localhost:3000/observability/events`).
  - Volumes:
    - `.:/app:Z` bind-mounts the source.
    - An anonymous volume at `/app/node_modules` keeps the container's own dependency tree.
  - Command: `npm run dev -- --host 0.0.0.0`.
- **`docs` service**
  - Built from `docker/Dockerfile.docs`. Restarts `unless-stopped`.
  - Passes `.git` as the named additional build context `gitdir`, so the docs build can read history for each page's "last updated" date.
  - Publishes `${VITE_DOCS_PORT:-8090}` mapped to container port 80.

## Relationships
- `README.md` is the related documentation file. This compose file is the setup it describes for running the app and docs.
- It is paired with `npm run compose:rebuild` and `compose:restart` scripts.
- It is paired with a backend that owns host ports 3000-3099.

## Notes
- **Do not add other variables to `environment:`.** Everything else (Faro, Umami, locales, debug flags) reaches the app through the bind-mounted `.env`. Compose `environment:` entries become `process.env`, and Vite's `loadEnv` applies `process.env` after the `.env` files. Anything listed there would override `.env` and could no longer be changed by editing it.
- **`node_modules` goes stale.** The anonymous volume is populated from the image only once, when it is first created. After a dependency change, rebuilding the image alone does nothing. The container then runs new source against old modules, and Vite fails with `Cannot find package 'x' imported from` the Vite config. Use `npm run compose:rebuild`, which passes `down -v`, instead of `compose:restart`.
- **`--host 0.0.0.0` is set here, not in the `dev` script.** Vite binds to 127.0.0.1 by default, which would make the published port unreachable from outside the container. Keeping the flag in compose avoids exposing the server to the LAN when running on the host.
- **Docs builds need a real `.git` directory.** Build from a checkout whose `.git` is a directory, not a linked worktree where it is a pointer file.
- **Port convention.** The repo uses host ports 8080-8099. The paired backend uses 3000-3099 and serves its own docs on 3090.
