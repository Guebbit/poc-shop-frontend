---
source: src/modules/antibot/tests/human-check.spec.ts
<<<<<<< HEAD
generated_at: 2026-12-14T10:43:15.213937+00:00
=======
source_sha256: 57ed5f6514071bae452ffd1cb4a01e4f850590e137e6c50cc7848441dc132599
context_sha256: d0fc5d08c88dddef8e9459c9bbad77d9b4f030685516ba259d560959619d2473
generated_at: 2026-12-19T06:18:40.533043+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# src/modules/antibot/tests/human-check.spec.ts

## Purpose
<<<<<<< HEAD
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
=======
Vitest unit tests for `src/modules/antibot/components/HumanCheck.vue`, the provider-neutral human-challenge widget. The tests check that the component picks the correct branch (nothing, ALTCHA, or Turnstile) from the answer of `GET /config`. The vendor widgets themselves are mocked, because testing them would test a library and not this component.

## Key elements
- **Module mocks**
  - `altcha` is mocked to an empty module. HumanCheck imports it only to register `<altcha-widget>`, so no real custom-element or proof-of-work code runs.
  - The antibot config module keeps its real exports, but `fetchAntibotConfig` is replaced with `vi.fn()`.
  - The antibot challenge module is replaced with a mocked `fetchAntibotChallenge`.
- **`beforeEach`**: resolves `fetchAntibotChallenge` with a canned PBKDF2/SHA-256 challenge and signature. The altcha branch always fetches a challenge after mount. Without this default, every other case would also hit a `.then()` on `undefined`.
- **`config(provider, parameters)`**: helper that builds a `GET /config` body. It sets `rungs` to `{ identityBudgets: true, emailPolicy: 'off' }`.
- **`afterEach`**: removes any `script[data-antibot-vendor]` elements from the document and calls `vi.clearAllMocks()`.
- **`HumanCheck — provider branching`** tests:
  - With provider `none`, neither `[data-test=human-check-altcha]` nor `[data-test=human-check-turnstile]` renders.
  - With `altcha`, the altcha wrapper and an `altcha-widget` element render, and the turnstile wrapper does not.
  - With `turnstile` (given `siteKey` and `scriptUrl`), the turnstile wrapper renders, the altcha wrapper does not, and a `script[data-antibot-vendor="<scriptUrl>"]` is added to the document.
  - When a `verified` `CustomEvent` with `detail.payload` is dispatched on `altcha-widget`, the component emits `solved` with that payload. Nothing is emitted before the event.
- **`HumanCheck — an API that cannot be reached`**: `fetchAntibotConfig` rejects with `aProblem(0, [{ code: 'NETWORK_ERROR', ... }])`. The test expects no widget, exactly one warning logged through a spy on the logger's `warn`, and no unhandled rejection.

## Relationships
- `src/modules/antibot/components/HumanCheck.vue`: the component under test, mounted with `@vue/test-utils`.
- `src/modules/antibot/config.ts`: provides `fetchAntibotConfig`, which is mocked per test to select the provider.
- `src/modules/antibot/challenge.ts`: provides `fetchAntibotChallenge`, which is mocked to return a fixed challenge.
- `tests/support/unit/fixtures.ts`: provides `aProblem`, used to build the network-error rejection.

## Notes
- Tests rely on `flushPromises()` after `mount` so the async config fetch settles before assertions.
- The `afterEach` script cleanup stops injected Turnstile `<script>` tags from leaking between tests.
>>>>>>> core
