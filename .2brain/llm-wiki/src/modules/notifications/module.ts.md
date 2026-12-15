---
source: src/modules/notifications/module.ts
source_sha256: e8528f14c893bb548f53ba8078ae2745f580b81697914d91a485511308b9cdf1
context_sha256: ca67b6e1ac68a091a2ab16003b79043bec26be853566e455ab068e3dc6ce0b2b
generated_at: 2026-12-14T11:40:40.561759+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/notifications/module.ts

## Purpose
Manifest for the `notifications` module, which is the signed-in visitor's inbox. It shows as a bell in the shell's app bar, with no routes and no menu entry. The server keeps the messages until the owner deletes them. They are filled into the toolkit's message store and pushed live over SSE. The module only reads and renders what arrives. It is a supporting-subdomain "courtesy surface": removing it costs the reader a message, never a capability.

## Key elements
- **Default export** is an object that `satisfies AppModule`, with these fields:
  - `name: 'notifications'`.
  - `devBlocks`: an "Inbox" documentation block pointing to `docs/modules/notifications.md`. It is set only when `import.meta.env.DEV` is true, and is `undefined` in production builds.
  - `routes: []`: the module declares no routes.
  - `setup`: calls `registerNotices(coreNotices)`, which registers how the core's notification codes read and link.
  - `responseSchemas`: lazily imports `./response-schemas` and returns `notificationsResponseSchemas`.
  - `locales`: lazy `en` and `it` JSON dictionaries, wrapped with `dictionary` from `@/kernel/registry`.
  - `slots['app-bar']`: an async component, `NotificationsBell.vue`, loaded with `defineAsyncComponent`.

## Relationships
- `./notices` supplies `coreNotices`, the core's notification-code definitions.
- `./notice-registry` supplies `registerNotices`, which `setup` calls to register those notices.
- `src/modules/shop-tasks/module.ts` and `src/modules/tasks/module.ts` are neighbors in the graph. This file does not import them, and the doc comment says the module depends on no sibling. Each other module registers its own notification codes (wording and links).
- `AppModule` and `dictionary` come from `@/kernel/registry`. The shell's app bar hosts the bell through the `app-bar` slot.

## Notes
- The server writes notifications when a product vanishes from a cart or wishlist, or when a guest-cart merge refuses a line. No producer module is imported here, and none imports this one.
- The bell, its panel and its store are lazy-loaded so they stay out of the eager entry chunk.
- The `devBlocks` text is gated on `import.meta.env.DEV`, so Vite folds it away in a build.
- The doc comment points to `docs/modules/notifications.md` (§ "Its neighbourhood") for the context map.
