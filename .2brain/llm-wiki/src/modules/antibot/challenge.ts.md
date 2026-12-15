---
source: src/modules/antibot/challenge.ts
source_sha256: 53b74dc335a6f3ec1ddd80117047857726f4a005265c4fbac6303ff4c141fc49
context_sha256: cb5945232d23bebd0de07fc4304d4d487854577eb343e601ba5c6f220b6fc987
generated_at: 2026-12-14T10:41:40.769347+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/antibot/challenge.ts

## Purpose
A thin wrapper around the antibot API's challenge call. `HumanCheck.vue` can't import `@api` directly because `.vue` files are blocked by the `no-restricted-imports` lint rule, so this module makes the call on its behalf.

## Key elements
- `fetchAntibotChallenge` — takes no arguments and returns `getAntibotChallenge()` from `@api`. The result is a fresh ALTCHA challenge for the widget to solve.

## Relationships
- `src/modules/antibot/components/HumanCheck.vue` — the consumer. It uses this function to get challenges instead of calling `@api` itself.
- `src/modules/antibot/index.ts` — a sibling in the same module. The file content doesn't show how the two are connected.
- `src/modules/antibot/tests/challenge.spec.ts` — the spec for this file.
- `src/modules/antibot/tests/human-check.spec.ts` — the spec for the component that uses it.
- `@api` — the source of `getAntibotChallenge`.

## Notes
- The challenge is only meaningful once `fetchAntibotConfig` reports the `altcha` provider. Every other provider 404s on this call, so check the config first.
