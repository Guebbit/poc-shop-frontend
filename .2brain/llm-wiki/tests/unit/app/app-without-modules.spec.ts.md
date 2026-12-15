---
source: tests/unit/app/app-without-modules.spec.ts
source_sha256: 29090f4c36b669d7be8ff10a801146364d985198580f564c22e92c3866a12237
context_sha256: 9585eaabf0850217acd51881a29b1ef59cbd93a285a86d3dbda0c96463872548
generated_at: 2026-12-14T14:35:55.391097+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/app/app-without-modules.spec.ts

## Purpose
Unit test of the app shell with zero modules. It mounts the real `App` on the real router, pinia, i18n, Vuetify and Vue Query, in the order `src/main.ts` installs them, with `enabledModules` mocked to `[]`. It verifies that the shell works when every module has been stripped. It deliberately has no `requires-module` header so it survives a full module strip.

## Key elements
- `vi.mock('@/modules', ...)`: forces `enabledModules` to an empty array.
- `OPERATOR_NAME`: operator legal name returned by the stubbed `GET /config`. A module-owned footer line would print it, so it must not appear on the page.
- `MODULE_PATHS`: `/account`, `/locales`, `/antibot` and `/analytics`. None of these may be requested.
- `requested` / `recordRequest`: collect the path of every request made to the stub API, via the MSW server's `request:start` event.
- `mountApp(path)`:
  - creates and activates a fresh pinia;
  - calls `wireModulesIntoCore()`;
  - mounts `App` with an empty slot registry (`collectModuleSlots([])`) provided under `SLOTS_KEY`;
  - runs `mergeRemoteLocales()`, then `loadConfig()`, `router.push(path)`, `router.isReady()` and `flushPromises()`;
  - resolves with the wrapper.
- Test cases:
  - The home page (`#home-page`) renders, and no module path is requested.
  - There is no login, sign-up or logout entry, and the `Login` and `Signup` routes are absent.
  - The footer renders, `/config` was requested, and the operator name is not in the page.
  - An unknown path resolves to the `Error` route with status `404`, and `#error-page` is shown.
  - `supportedLanguages` equals `bundledLocales`, and nothing under `/locales` is requested.

## Relationships
- `tests/support/unit/msw-server.ts`: supplies the shared `server`. The test listens to its `request:start` events and overrides `GET */config` per test. Unanswered requests are refused by this shared server.
- `tests/support/unit/config-answer.ts`: `configAnswer({ operator: { legalName } })` builds the `/config` response body.
- `tests/support/unit/wire-modules.ts`: `wireModulesIntoCore()` is called before each mount.

## Notes
- `beforeEach` stubs `globalThis.scrollTo`, because jsdom lacks it and the router's scroll behaviour calls it on every navigation.
- `afterEach` calls `resetConfig()`, restores mocks, removes the request listener and unmounts the wrapper. The router and query client are shared module singletons, so the test relies on this cleanup.
- The mount uses `attachTo: document.body`, which lets assertions read `document.body.textContent`.
- `mountApp` loads the config itself, standing in for a module's setup. That is how the footer test shows the operator data is available but the shell does not draw it.
