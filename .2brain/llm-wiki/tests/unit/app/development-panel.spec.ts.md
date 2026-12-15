---
source: tests/unit/app/development-panel.spec.ts
source_sha256: 0e162132f0f0e875bde451facb9da3be1902d8d30a4e581508cfbe2948deef30
context_sha256: 51fbc65e9cb0cade3b550d1164220729ba25613b488591ea7c92341cd39c2ee0
generated_at: 2026-12-14T14:36:21.123388+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/app/development-panel.spec.ts

## Purpose
Unit tests for the development panel (`src/app/dev/DevelopmentPanel.vue`). The panel shows one block per enabled module plus a kernel ("core") block, links only to screens the current viewer may open, and lists local services. The spec deliberately has no `requires-module` header: it reads the module registry, so it keeps working if any module is removed.

## Key elements
- **`holder` / `vi.mock('@/modules')`**: hoisted holder that replaces `enabledModules` with a getter. Each case assigns `holder.modules` before mounting. `realModules` is a snapshot of the build's real modules, restored in `beforeEach`.
- **`expectedCards(modules)`**: computes the expected card order: each module's `devBlocks` (using `module ?? name`), then `EXTRA_BLOCKS` (`['core']`).
- **`mountPanel()`**: mounts the panel with the test's pinia and the real router, i18n and Vuetify.
- **`signInWith(rules)`**: calls `signInForTest()`, then `useSessionStore().setViewer(VIEWER, rules)` with packed tenant/platform rules.
- **`linkedRoutes(panel)` / `blockModules(panel)`**: read `data-route` from `[data-test=dev-link]` and `data-module` from `[data-test=dev-block]`.
- **Request recording**: `recordRequest` is attached to the MSW server's `request:start` event and collects request paths in `requested`.
- **Test groups**:
  - *the blocks*:
    - every enabled module has a block, with `core` last;
    - every line whose owner is enabled names an existing router route (with a canary that checks the lines were actually read);
    - a sample module's blocks appear only while it is enabled;
    - removing any module removes its block and the links to its routes;
    - with no modules, only `core` and the services remain.
  - *a line with a detail*: a detail function reading `publicConfig` updates after `loadConfig()` with no extra request beyond `/config`. A line without a detail renders no `dev-detail` element.
  - *the links follow the menu rule*:
    - a guest gets `Login` and no `auth`-access routes;
    - an administrator (`read User`) gets `UsersList` but not `Admin` or `Login`;
    - an operator (`read ObservabilitySnapshot` on the platform scope) gets `Admin`;
    - server-only lines are labelled "server only, proven by tests" with no link.
  - *the services*: the `api` service links end in `/livez`, `/readyz` and `/config`.
  - *the sample pinned button*: a `nav-badge` appears only after clicks and counts the presses.

## Relationships
- Uses the shared helpers `tests/support/unit/msw-server` (`server`), `tests/support/unit/config-answer` (`configAnswer()` for the `/config` stub) and `tests/support/unit/fake-session` (`signInForTest`).
- Mocks `@/modules` to control which modules the panel sees; the real modules' `devBlocks` and `routes` are what the tests check.
- It does not import `tests/support/unit/wire-modules.ts` or `src/main.ts` directly.

## Notes
- The router is built at import and keeps every route. That is how the tests show the panel hides what the current build doesn't enable.
- `afterEach` unregisters the MSW listener, calls `resetConfig()` and unmounts the wrapper. Cases that mount more than once unmount each panel themselves.
- The blocks test also asserts that every real module declares at least one `devBlocks` entry.
