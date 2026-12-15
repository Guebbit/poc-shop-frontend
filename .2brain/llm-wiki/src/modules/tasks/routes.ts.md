---
source: src/modules/tasks/routes.ts
source_sha256: fd5d77067e04912063c200d4b17f6c48a86f650fd1e61a2fcf78371316e07a86
context_sha256: 1496d0ff8401822e1528be3fc554bbfdc436f3b18415ab7db571764af6224bf0
generated_at: 2026-12-14T12:59:31.532971+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/tasks/routes.ts

## Purpose
Defines the route table for the tasks module. It covers the public contact form, the staff task inbox, the single-task detail page, and an optional "Helpdesk" route. The helpdesk route exists only when the deployment configures a helpdesk URL.

## Key elements
- **`helpdeskUrl`** (named export): the helpdesk's public URL, from `readZammadUrl()`. It is read once when the module loads. Per the source comment, `config.js` is in place before the bundle runs, so changing the URL takes a container restart.
- **Default export**: an array of `RouteRecordRaw` records, all lazy-loaded except Helpdesk:
  - `contact` (`Contact`): **public**, with no `access` or `can` meta. It loads `src/modules/tasks/views/Contact.vue`.
  - `tasks` (`TaskInbox`): `access: 'auth'` and `can: ['read', 'Task']`. It loads `src/modules/tasks/views/TaskInbox.vue`.
  - `tasks/:id` (`TaskDetail`): same auth and permission meta as the inbox. It loads `src/modules/tasks/views/TaskDetail.vue`.
  - `helpdesk` (`Helpdesk`): included only if `helpdeskUrl` is truthy. It has the same auth and permission meta as the inbox.
- **Helpdesk route component**: an inline object whose `beforeRouteEnter` calls `location.assign(helpdeskUrl)` and returns `false`. Entering the route sends the browser to the helpdesk, and the in-app navigation is cancelled. The source comment says this is "routeless, like `Logout`".

Each route's `meta.title` is an i18n key: `contact-page.page-title`, `tasks-page.page-title`, `task-detail-page.page-title` and `navigation.label-helpdesk`.

## Relationships
- **`src/modules/tasks/helpdesk.ts`**: provides `readZammadUrl`, which this file calls to set `helpdeskUrl`.
- **`src/modules/tasks/module.ts`**: a sibling in the same module. Per the file's doc comment, the routes are "mounted under the app's module registry". The registration itself is not shown in this file.
- **`src/modules/tasks/tests/routes.spec.ts`**: the spec file for this route table.

## Notes
- The Helpdesk route is decided at module load, not per navigation. The source comment says that without a URL there is no route and no menu entry.
- Only `contact` is reachable without logging in. The other routes require `access: 'auth'` and the `read` permission on `Task`.
- Route paths are relative (no leading `/`), so they depend on the parent mount point.
