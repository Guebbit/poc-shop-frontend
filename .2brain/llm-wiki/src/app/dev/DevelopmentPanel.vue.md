---
source: src/app/dev/DevelopmentPanel.vue
source_sha256: 9a7fd402cc307dc755c11af72a2f075acb53320c825fd5500c0bfef0d2c89680
context_sha256: 872fa5e80f9cfa9871c7039b093ee09c44c59452890c7bc0ed00a6584aff1878
generated_at: 2026-12-19T10:58:43.484073+00:00
model: claude-code:claude-sonnet-5-5
---

# src/app/dev/DevelopmentPanel.vue

## Purpose
The development panel shown on the Home page. It lists what the app does module by module, where each feature can be opened, and which local services are running around it. `Home.vue` loads it. Each module declares its own `devBlocks`, and only in development, so a production build contains neither this file nor its data. The panel only reads the registry, the router and the session the app already holds.

## Key elements
- `TEXT`: every visible string of the panel. The strings are English and technician-facing, with no locale keys.
- `enabledNames`: a set made of `core` plus the names in `enabledModules`.
- `ShownLine`: a drawn line, with `text`, an optional live `detail`, and either a `route` (a link) or a `note` (the reason there is no link).
- `showLine(owner, line)`: decides how one `AppDevelopmentLine` is drawn, or that it is hidden.
  - A `serverOnly` line gets the note "server only, proven by tests".
  - A line with no `route` is plain text.
  - It returns `undefined` (the line is hidden) when the module owning the route (`routeOf ?? owner`) is not enabled, or when `router.hasRoute` fails.
  - Otherwise it resolves the route and checks `canAccess(meta, { isAuth, can })`. If access is granted, the line becomes a link. If not, it gets the note "only when signed out" for `guest` routes, or "sign in with more rights" for the others.
  - It calls `line.detail?.()` on each evaluation, so details are read live.
- `blocks` (computed): the `devBlocks` of each enabled module, followed by the kernel's `CORE_BLOCK` (owner `core`). Each block's `module` defaults to its owner, and its `lines` are filtered through `showLine`.
- `apiBase`: `readApiUrl()`, or `location.origin` when no API URL is configured.
- `services` (computed `ServiceRow[]`): the rows of "Local services".
  - API: links to the base address and to `/livez`, `/readyz` and `/config`.
  - Mail: `http://localhost:8025`.
  - Webhook receiver: `https://127.0.0.1:3070`.
  - Statistics: whether Umami is configured, from `readUmamiConfig()`.
- `presses` and `pressesLabel`: a counter and its accessible label for the sample pinned button. The counter resets on reload.
- Template: a grid of `v-card` blocks, the services list, and a sample `AppNavPinnedButton` next to a `v-btn` that increments `presses`. The `data-test` attributes are `dev-panel`, `dev-block`, `dev-line`, `dev-detail`, `dev-link`, `dev-note`, `dev-service`, `dev-sample` and `dev-sample-press`.

## Relationships
- `src/kernel/registry.ts`: supplies the `AppDevelopmentLine` type, which describes the `text`, `detail`, `route`, `routeOf` and `serverOnly` fields that `showLine` reads. The `devBlocks` that modules declare on the entries of `enabledModules` also follow the registry's shape.

## Notes
- Link visibility uses the same rule as the menu (`router.hasRoute` plus `canAccess`), so a refused line explains itself instead of redirecting.
- Hidden lines (routes of disabled modules or unregistered routes) are dropped silently. Refused lines stay visible, with a note.
- Further documentation is referenced at `docs/understand/modules-adding-and-deleting.md`.
