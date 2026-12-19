---
source: src/modules/antibot/tests/config.spec.ts
generated_at: 2026-12-19T11:18:49.239315+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/antibot/tests/config.spec.ts

## Purpose
Vitest spec for `fetchAntibotConfig`. Its module doc says `human-check.spec.ts` mocks `fetchAntibotConfig` away to test `HumanCheck.vue`'s own branching. This file is therefore the only place that checks the function reads the public config.

## Key elements
- `vi.mock('@/infrastructure/config.ts', ...)`: replaces that module with a `loadConfig` that is a `vi.fn()`, so each test sets what the public config returns.
- Test "answers the antibot member of the public config": `loadConfig` resolves to a stub `{ antibot: 'antibot-config' }`, and `fetchAntibotConfig()` must resolve to `'antibot-config'`.
- Test "rejects when the public config could not be read": `loadConfig` resolves to `undefined`, and `fetchAntibotConfig()` must reject with an error whose message contains `'public config'`.

## Relationships
- `src/modules/antibot/config.ts`: the module under test. The spec imports `fetchAntibotConfig` from it and checks how it uses the mocked `loadConfig`.
- `tests/support/stub.ts`: supplies `asStub`, which the spec uses to cast the partial config object `{ antibot: ... }` (as `asStub<never>`) so it can be passed to `mockResolvedValue`.
