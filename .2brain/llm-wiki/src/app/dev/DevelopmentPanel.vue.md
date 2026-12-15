---
source: src/app/dev/DevelopmentPanel.vue
source_sha256: 9a7fd402cc307dc755c11af72a2f075acb53320c825fd5500c0bfef0d2c89680
context_sha256: 4c498e08001675f35988bf34e561bcbf62d9d94d6530ccba714d52a24396e999
generated_at: 2026-12-14T09:51:35.988211+00:00
model: claude-code:claude-sonnet-5-5
---

# src/app/dev/DevelopmentPanel.vue

## Purpose
The development panel shown on the Home page. It lists what the app does module by module, shows where each screen can be opened, and links to the local services around the app (API, mail, webhook receiver, statistics). It is development-only: the file and the modules' `devBlocks` data stay out of production builds. The panel only reads existing state (registry, router, session) and never fetches or asks for anything of its own.

## Key elements
- **`TEXT`**: a constant holding every visible string. English only, technician-facing, with no i18n keys.
- **`enabledNames`**: a set made of `'core'` plus the names of all modules in `enabledModules`.
- **`ShownLine`**: the shape of a drawn line: `text`, optional `detail`, and either `route` (a link) or `note` (the reason there is no link).
- **`showLine(owner, line)`**: decides how one `AppDevelopmentLine` is drawn.
  - `serverOnly` lines get the note "server only, proven by tests".
  - Lines with no route are plain text.
  - It returns `undefined` (the line is hidden) if the owning module (`line.routeOf ?? owner`) is not enabled, or if `router.hasRoute` is false.
  - It resolves the route and checks `canAccess(meta, { isAuth, can })`. If access is allowed, the line gets a link. If not, it gets a note: "only when signed out" for `meta.access === 'guest'`, otherwise "sign in with more rights".
  - `line.detail?.()` is called on each render to read a live fact.
- **`blocks`** (computed): each enabled module's `devBlocks`, followed by the kernel's `CORE_BLOCK`. Each block gets `module` (falling back to the owner) and its visible `lines`.
- **`apiBase`**: `readApiUrl()` or `location.origin`.
- **`services`** (computed): rows for API (base URL, `/livez`, `/readyz`, `/config`), Mail (`http://localhost:8025`), Webhook receiver (`https://127.0.0.1:3070`) and Statistics (reports whether Umami is configured via `readUmamiConfig()`).
- **`presses` / `pressesLabel`**: a counter and its accessible label (e.g. "2 presses") for the sample pinned-button demo. The counter resets on reload.
- **Template**: a card grid of blocks, the local-services list, and a sample `AppNavPinnedButton` with a "Press" `v-btn` that increments the badge. It carries `data-test` hooks such as `dev-panel`, `dev-block`, `dev-line`, `dev-link`, `dev-note`, `dev-service` and `dev-sample`.

## Relationships
- **`src/kernel/registry.ts`**: supplies the `AppDevelopmentLine` type. Lines carry `text`, `detail`, `route`, `routeOf` and `serverOnly`. Each module's `devBlocks` is consumed through `enabledModules`.
- **`docs/reference/src-modules.md`**: no direct interaction in the code.

## Notes
- Link visibility follows the same rule as the menu (`router.hasRoute` plus `canAccess`). A refused line explains why instead of redirecting.
- `apiBase`, `enabledNames` and the umami status are read when the component is set up, so changing them needs a reload. The `services` computed only re-evaluates if its reactive dependencies change.
- Lines whose route belongs to a module this build does not enable are dropped silently.
