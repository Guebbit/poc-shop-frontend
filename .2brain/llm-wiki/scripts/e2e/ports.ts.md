---
source: scripts/e2e/ports.ts
source_sha256: 78c3ef3fbf712b1222149cf5460d795a122c58ecc0840878fffc2501c310c033
context_sha256: 370ef39fc8d0d53aa5f48af7011ebf85ed08ea6145dd1887304515f8b0409536
generated_at: 2026-12-14T09:37:13.719313+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/e2e/ports.ts

## Purpose
Single source of truth for every port a local e2e run listens on. Each port is read from its own environment variable (documented in `.env-example` under "e2e ports"), with today's number as the default. Values are read at call time, not import time, because launchers load `.env` after their imports have run.

## Key elements
- `portFrom(name, fallback)` (private): returns the fallback when the variable is unset or empty. Otherwise it parses an integer in 1–65535, and throws `[e2e-ports] NAME=value is not a port (1-65535)` if the value is invalid, so a typo never silently falls back to the default.
- `appPort()` / `appOrigin()`: the preview or dev server that serves the built app (Cypress' `baseUrl`). Variable `E2E_APP_PORT`, default 8085. The origin is `http://localhost:<port>`.
- `backendPort()` / `backendOrigin()`: the throwaway demo backend of a single-process run (serial, antibot, visual, dev, lighthouse). Variable `E2E_BACKEND_PORT`, default 3100.
- `shardBackendPortBase()`: first demo-backend port of a sharded run, where shard N uses base + N. Variable `E2E_SHARD_BACKEND_PORT_BASE`, default 3101.
- `webhookSinkPort()`: the webhook sink hosted by one Cypress process. Variable `E2E_WEBHOOK_SINK_PORT`, default 3200.
- `shardSinkPortBase()`: first webhook sink port of a sharded run, where shard N uses base + N. Variable `E2E_SHARD_SINK_PORT_BASE`, default 3201.
- `liveBackendPort()`: the live backend (`npm run host -- e2e:live`). Variable `E2E_LIVE_BACKEND_PORT`, default 3000.
- `analyticsSinkPort()`: the Lighthouse audit's local analytics sink. Variable `E2E_ANALYTICS_SINK_PORT`, default 3190.
- `withPorts(argument)`: replaces the `{E2E_APP_PORT}` and `{E2E_BACKEND_PORT}` placeholders in an npm script argument with the current ports.
- `appOriginEnvironment()`: returns `NODE_FRONTEND_URL` and `NODE_CORS_ORIGIN`, both set to the app origin, for a demo backend's environment.

## Relationships
The neighbor list gives no direction for these dependencies, so this page only states what the file's own contents show.
- `scripts/e2e/with-ports.ts` fills the placeholders through `withPorts`. npm script arguments cannot read `.env` or set defaults, so they use placeholders instead.
- The doc comments describe the sharded run (`scripts/e2e/run-shards.ts`) as the user of the shard base ports.
- The doc comments describe `cypress.config.ts` as using `appPort()` for `baseUrl`.
- The Lighthouse scripts (`scripts/lighthouse/*`) and the demo backend runner (`scripts/demo/run-backend.ts`) are the likely consumers of the single-process backend and analytics sink ports and of `appOriginEnvironment`.
- `tests/unit/scripts/e2e/ports.spec.ts` is the unit test for this module.

## Notes
- Ports are functions, not constants, so call them after `.env` has loaded. Reading them at module top level would defeat the call-time design.
- 3100 is deliberately not 3000 (the dev backend's port, likeliest to be taken) and sits below the shard base of 3101, so the single-process and sharded schemes never collide.
- Only `liveBackendPort` has to match code outside this file: it must equal the paired backend's own `NODE_PORT`. The live Umami and Mailpit ports are the backend compose's `UMAMI_PORT` and `MAILPIT_UI_PORT`, read by the live recipe and workflow rather than here.
- The source header points to an "e2e ports" section of the run-locally build documentation.
