---
source: src/modules/antibot/tests/config.spec.ts
generated_at: 2026-12-14T10:42:52.612549+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/antibot/tests/config.spec.ts

## Purpose
Vitest unit tests for `fetchAntibotConfig` from `src/modules/antibot/config.ts`. Per the module doc comment, `human-check.spec.ts` mocks `fetchAntibotConfig` away to test `HumanCheck.vue`'s own branching, so this file is the only place that verifies it actually reads the public config.

## Key elements
- `vi.mock('@/infrastructure/config.ts', ...)`: replaces `loadConfig` with a `vi.fn()`, so no real config is loaded.
- Test "answers the antibot member of the public config": `loadConfig` resolves to `{ antibot: 'antibot-config' }`, and `fetchAntibotConfig()` is expected to resolve to `'antibot-config'`.
- Test "rejects when the public config could not be read": `loadConfig` resolves to `undefined`, and `fetchAntibotConfig()` is expected to reject with an error whose message contains `public config`.

## Relationships
- `src/modules/antibot/config.ts`: the module under test (`fetchAntibotConfig`).
- `tests/support/stub.ts`: supplies `asStub`, which casts the partial `{ antibot: ... }` object to `never` so it can be passed to the mocked `loadConfig` without building a full config.

## Notes
- Both tests return the `expect(...).resolves/rejects` promise rather than using `async/await`, so Vitest awaits the assertion.
- The failure test only checks that the error message contains `public config`. It does not check the error type.
