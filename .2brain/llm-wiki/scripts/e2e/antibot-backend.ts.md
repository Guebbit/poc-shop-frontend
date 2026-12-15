---
source: scripts/e2e/antibot-backend.ts
source_sha256: 99246f86ea2b9812338edb2c31b2ea5ee45f98e92f378b7870a3bb7631e09aa2
context_sha256: 3bb7526cd2ae2b2f250c0fa1df3514ff39636bac141d36215a9ab90bfc12c5cb
generated_at: 2026-12-14T09:34:46.708026+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/e2e/antibot-backend.ts

## Purpose
Defines the environment and CLI flag for booting the demo backend with its human-challenge (antibot) provider switched on. It uses `altcha`, a self-hosted proof-of-work provider that needs no vendor or network. The same definition is shared so every antibot-capable entry point boots an identical backend.

## Key elements
- `ANTIBOT_BACKEND_ENV` — read-only record of environment variables that enable the provider:
  - `NODE_ANTIBOT_PROVIDER: 'altcha'`
  - `NODE_ANTIBOT_ALTCHA_SECRET` — a fixed, throwaway secret. It is required when `altcha` is selected and guards nothing.
  - `NODE_ANTIBOT_ALTCHA_COST: '1000'` — PBKDF2 iterations, far below the 100000 default, so a solve takes milliseconds.
  - `NODE_AUTH_RATE_LIMIT_MAX: '6'` — not a provider setting. It is the per-account failed-login budget per window, set small so a journey reaches the login check in a few wrong passwords.
- `ANTIBOT_FLAG` — the string `'--antibot'`, the argument `run-backend.ts` accepts to boot with the antibot env.
- `wantsAntibotBackend(argv)` — returns whether `argv` (arguments after the script name) includes `ANTIBOT_FLAG`.

## Relationships
- `scripts/demo/run-backend.ts` — the single-process `backend:demo --antibot` entry point. Per the header comments, it takes `--antibot` and boots with `ANTIBOT_BACKEND_ENV`.
- `scripts/e2e/run-shards.ts` — the demo shard uses this env, so it boots the same backend.
- `tests/unit/scripts/e2e/antibot-backend.spec.ts` — the unit spec for this module.
- The live workflow's antibot matrix entry also uses it, per the header comments.

## Notes
- The login check engages once half of the rate-limit budget is spent. With a max of `6`, that is after three failures, so the fourth try carries the check. The `AC18` journey leaves the account at that point.
- The run's other backends raise `NODE_AUTH_RATE_LIMIT_MAX` far past reach. The live workflow falls back to its own value for non-antibot runs.
- The `NODE_ANTIBOT_*` variables belong to the backend's set, documented in `.env-example` under "Anti-automation — rung 4".
- The secret and low cost are only safe because this is a throwaway demo backend on loopback.
