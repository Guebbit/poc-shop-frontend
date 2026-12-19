---
source: src/modules/notifications/module.ts
source_sha256: e8528f14c893bb548f53ba8078ae2745f580b81697914d91a485511308b9cdf1
context_sha256: 1e42a0eb3915e8571282ab115c821cf2ff2182a0d7cd3c1604b021b25ac73056
generated_at: 2026-12-19T11:30:08.341004+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/notifications/module.ts

## Purpose
Manifest for the `notifications` module, which is the signed-in visitor's inbox. It has no routes and no menu entry. It contributes a bell component to the shell's `app-bar` slot, plus response schemas and locale loaders for the app registry. It is a "supporting" subdomain, and the code calls it a courtesy surface: deleting it costs the reader a message, never a capability.

## Key elements
- **Default export**: an object that `satisfies AppModule` (from `@/kernel/registry`).
  - `name: 'notifications'`.
  - `devBlocks`: dev-only "Inbox" info block that links to `docs/modules/notifications.md`. It is `undefined` outside `import.meta.env.DEV`, so Vite drops the text from production builds.
  - `routes: []`: no routes.
  - `setup`: calls `registerNotices(coreNotices)`, which registers how the core's notification codes read and link.
  - `responseSchemas`: lazily imports `./response-schemas` and returns `notificationsResponseSchemas`.
  - `locales`: lazy `en` and `it` JSON dictionaries, wrapped with `dictionary`.
  - `slots['app-bar']`: the `NotificationsBell.vue` component, loaded with `defineAsyncComponent`.

## Relationships
- `./notices` supplies `coreNotices`, the core notification code definitions.
- `./notice-registry` supplies `registerNotices`, which `setup` uses to register them.
- `src/modules/tasks/module.ts` and `src/modules/shop-tasks/module.ts` are neighbors. The file's comments say other modules word and link their own notification codes, so they presumably register their own notices. This file imports neither of them, and the doc comment says no producer module is imported here and none imports this one.
- `scripts/audit/spec-gaps/SKILL.md` is listed as a graph neighbor. The file content shows no direct interaction with it.

## Notes
- The module reads and renders what arrives. The server writes notifications (product vanished from a cart or wishlist, or a guest-cart merge refused a line). Messages are kept until the owner deletes them, filled into the toolkit's message store, and pushed live over SSE.
- The bell is lazy-loaded so the panel and its store stay out of the eager entry chunk.
- Context map: `docs/modules/notifications.md` § "Its neighbourhood".
