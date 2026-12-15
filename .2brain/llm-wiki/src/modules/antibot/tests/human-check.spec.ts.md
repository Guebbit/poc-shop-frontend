---
source: src/modules/antibot/tests/human-check.spec.ts
generated_at: 2026-12-14T10:43:15.213937+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/antibot/tests/human-check.spec.ts

## Purpose
Vitest unit tests for `HumanCheck.vue`, the provider-neutral human-challenge widget. The tests verify that the component picks the correct branch based on the answer from `GET /config`. The vendor widgets (the `altcha` web component and Cloudflare's `window.turnstile`) are mocked out, because exercising them would test the libraries rather than this component.

## Key elements
- **Module mocks**
  - `altcha` is mocked to an empty module. `HumanCheck` imports it only for the side effect of registering `<altcha-widget>`.
  - `src/modules/antibot/config.ts` is mocked with `importOriginal`, so everything else is kept and only `fetchAntibotConfig` becomes a `vi.fn()`.
  - `src/modules/antibot/challenge.ts` is fully mocked, leaving only `fetchAntibotChallenge`.
- **`beforeEach`**: makes `fetchAntibotChallenge` resolve with a canned PBKDF2/SHA-256 challenge (parameters plus signature). The `altcha` branch always fetches a challenge on mount. Without this default, the other cases would reject with "Cannot read properties of undefined".
- **`config(provider, parameters?)`**: helper that builds a `GET /config` response body. It always includes `rungs: { identityBudgets: true, emailPolicy: 'off' }`.
- **`afterEach`**: removes any `script[data-antibot-vendor]` elements from the document and calls `vi.clearAllMocks()`.
- **`describe('HumanCheck — provider branching')`**
  - Provider `none` renders neither widget.
  - Provider `altcha` renders `[data-test=human-check-altcha]` and an `altcha-widget` element, and does not render the turnstile block.
  - Provider `turnstile` renders `[data-test=human-check-turnstile]` and injects a `script[data-antibot-vendor="<scriptUrl>"]` tag. The test passes `siteKey` and `scriptUrl` as parameters.
  - A `verified` `CustomEvent` dispatched on `altcha-widget`, with `detail.payload`, makes the component emit `solved` with that token.
- **`describe('HumanCheck — an API that cannot be reached')`**: when `fetchAntibotConfig` rejects with a `NETWORK_ERROR` problem built by `aProblem(0, ...)`, no widget renders. `logger.warn` is called exactly once, and no unhandled rejection is left behind.

## Relationships
- `src/modules/antibot/components/HumanCheck.vue`: the component under test, mounted with `@vue/test-utils`.
- `src/modules/antibot/config.ts`: `fetchAntibotConfig` is stubbed to supply the provider and parameters. The rest of the module is left real.
- `src/modules/antibot/challenge.ts`: `fetchAntibotChallenge` is stubbed to return a fixed challenge.
- `tests/support/unit/fixtures.ts`: provides `aProblem`, used to build the network-error rejection.

## Notes
- The turnstile test checks that the vendor script tag is injected into `document`. `afterEach` removes these tags so they don't leak between tests.
- The `solved` test dispatches ALTCHA's `verified` event manually, since the real widget is never run.
- The unreachable-API test spies on the `logger` from `@/infrastructure/utils/logger.ts` to assert that `warn` is called once.
