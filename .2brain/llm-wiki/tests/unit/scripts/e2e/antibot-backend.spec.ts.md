---
source: tests/unit/scripts/e2e/antibot-backend.spec.ts
generated_at: 2026-12-14T14:58:38.076570+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/scripts/e2e/antibot-backend.spec.ts

## Purpose
Vitest unit spec for `scripts/e2e/antibot-backend.ts`, the single definition of the backend environment an antibot e2e run boots. That backend is booted in three places: the demo shard, `backend:demo --antibot`, and the live workflow's matrix entry. The workflow is YAML and cannot import the constant, so this spec reads it as text and checks that it matches the constant.

## Key elements
- `REPO_ROOT`: the repo root, resolved four levels above this file. It is used to locate the live workflow file (`.github/workflows/e2e-live.yml`) that the spec reads as text.
- `describe('ANTIBOT_BACKEND_ENV')`:
  - Checks that the provider is `altcha`, that `NODE_ANTIBOT_ALTCHA_SECRET` is non-empty, and that `NODE_ANTIBOT_ALTCHA_COST` is below the default of 100000. A low cost lets a spec solve the challenge.
  - Checks that `NODE_AUTH_RATE_LIMIT_MAX` is at most 10. The login check engages at half the budget, so it must be only a few wrong passwords away.
  - Reads the live workflow file and checks that every env entry appears in it as `NAME: ${{ matrix.shard == 'antibot' && '<value>' || `. Any missing lines are collected and asserted equal to `[]`.
- `describe('wantsAntibotBackend')`: checks that it returns true when `ANTIBOT_FLAG` is present, alone or among other arguments, and false for an empty list or unrelated arguments.

## Relationships
- Imports `ANTIBOT_BACKEND_ENV`, `ANTIBOT_FLAG` and `wantsAntibotBackend` from `scripts/e2e/antibot-backend.ts`, which is the only module under test and the only graph neighbor.

## Notes
- The workflow check matches literal text only. It compares the left side of the `&& '<value>' || ` expression, because what follows `||` is the value every other entry boots with.
- The workflow file is read from disk and is not a graph neighbor. Changing a value in `ANTIBOT_BACKEND_ENV` without updating the workflow YAML in the same form fails the third test.
