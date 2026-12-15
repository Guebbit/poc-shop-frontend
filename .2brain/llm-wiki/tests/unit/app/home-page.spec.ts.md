---
source: tests/unit/app/home-page.spec.ts
source_sha256: be1abe0bc34944915e3251956824c9b9f6bcb7c45425a3b20c892f9e528e670a
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T14:38:20.458974+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/app/home-page.spec.ts

## Purpose
Unit tests for `Home.vue` (`src/app/views/Home.vue`), the home page. The page is an empty shell: it renders whatever modules contribute to the `home` slot and, in development only, the development panel after those contributions.

## Key elements
- `vi.mock('@/app/dev/DevelopmentPanel.vue', ...)`: replaces the panel with a stub `<section data-test="dev-panel">`. The panel's real contents are tested in a separate spec.
- `afterEach`: calls `vi.unstubAllEnvs()` so the `DEV` stubs don't leak between tests.
- `mountHome(slots = {})`: mounts `Home` with the slot contributions provided under `SLOTS_KEY` (from `@/kernel/slots`).
- Tests in `describe('Home')`:
  - With `DEV` false and no contributions, `#home-page` exists, has empty text, and has no dev panel. The test calls `flushPromises()` first, because the panel would load asynchronously.
  - With `DEV` true and one `home` contribution, the children of `#home-page` are `['landing', 'dev-panel']`, in that order.
  - With `DEV` false, a component contributed to `home` renders inside `#home-page`.

## Relationships
This file has no graph neighbors. It imports the home view, the slots kernel (`SLOTS_KEY`, `Slots`) and mocks the development panel, but none of these appear as tracked dependencies.

## Notes
- The dev/non-dev switch is driven by `vi.stubEnv('DEV', ...)`.
- Contributions are inline components with a `template` string, identified in assertions by `data-test` attributes.
- `SLOTS_KEY` is cast `as symbol` when used as a computed key in `provide`.
