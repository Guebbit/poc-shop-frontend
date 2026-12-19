---
source: tests/unit/scripts/e2e/antibot-backend.spec.ts
source_sha256: d431b25450f9cdafd245ffb75dcb96b39d89ad6b95d448a146f56ce323cec722
context_sha256: 1d607bb184f65fdc09fbfbfd3c7dea4dae1beb55d7d964755979cfe3991f17e3
generated_at: 2026-12-19T12:27:48.972345+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/scripts/e2e/antibot-backend.spec.ts

## Purpose
Vitest unit spec for `scripts/e2e/antibot-backend.ts`, the single definition of the backend environment that an antibot e2e run boots. That backend is started in three places: the demo shard, `backend:demo --antibot`, and the live workflow's matrix entry. The workflow is YAML and can't import the constant, so this spec reads it as text and checks it against the constant.

## Key elements
- `REPO_ROOT`: repo root, resolved four levels above this file. Used to locate the live workflow file `e2e-live.yml` under the repo's workflows directory.
- `describe('ANTIBOT_BACKEND_ENV')`:
  - Checks that the provider is `altcha`, that the altcha secret is non-empty, and that `NODE_ANTIBOT_ALTCHA_COST` is below the default of 100000, so a spec can solve the challenge.
  - Checks that `NODE_AUTH_RATE_LIMIT_MAX` is at most 10. The login check engages at half the budget, so it must be only a few wrong passwords away.
  - Reads the live workflow file and checks that every env entry appears in the expected form. The expected line is `NAME: ${{ matrix.shard == 'antibot' && '<value>' || `. The test asserts that the list of missing lines is empty.
- `describe('wantsAntibotBackend')`: checks that the function returns `true` when `ANTIBOT_FLAG` is present, alone or among other arguments. It returns `false` for an empty list or for other arguments only.

## Relationships
- Imports `ANTIBOT_BACKEND_ENV`, `ANTIBOT_FLAG` and `wantsAntibotBackend` from `scripts/e2e/antibot-backend.ts`, the only module under test.

## Notes
- The workflow check is a plain substring match. Only the left side of `||` is compared, because the right side is what every other matrix entry boots with.
- The spec reads the live workflow file from disk without importing it. Changing a value in `ANTIBOT_BACKEND_ENV` fails this spec until the workflow line is updated to match, and the same applies in the other direction.
