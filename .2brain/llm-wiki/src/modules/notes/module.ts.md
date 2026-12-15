---
source: src/modules/notes/module.ts
source_sha256: 59159b23b611cc92219b16aa7d1b2b37b4e8c5469cbae35db65f3ba2ad10394c
context_sha256: fd8307a5de21e2b27419e7817e569996a895c117e6dd0f378d3f04361a735b5d
generated_at: 2026-12-14T11:33:12.049928+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/notes/module.ts

## Purpose
The manifest for the `notes` module, which is the one file the application loads directly. It wires the domain's routes, navigation entry, response schemas, locale loaders and loading keys into the registry. It is a small, standalone domain meant to be copied as a template for new domains, and it anchors the core tests.

## Key elements
- **Default export** is an object that `satisfies AppModule`, with `name: 'notes'`. Its fields are:
  - `routes`: imported from `./routes`.
  - `loadingKeys: ['note']`: the keys its stores report loading under.
  - `eventTargets` and `auditTargets`: both map `note` to `'NoteTarget'`, the route for a note record's page. The bell and the audit log use them.
  - `navigation`: one entry, `NotesList`. It uses the label `navigation.label-notes`, `plural: 2`, `order: 20`, `section: 'admin'` and the `NotebookPen` icon from `lucide-vue-next`.
  - `responseSchemas`: lazily imports `noteResponseSchemas` from `./response-schemas`.
  - `locales`: lazy loaders for `en` and `it` JSON dictionaries, each wrapped with `dictionary` from `@/kernel/registry`.
  - `devBlocks`: development-only documentation blocks, titled "The module to copy". They link to `docs/modules/notes.md` and list lines pointing at routes (`NotesList`, `NoteCreate`, and `WebhookDeliveries` from the `webhooks` module). One line is marked `serverOnly`. The value is `undefined` outside development.
- **`declare module '@/infrastructure/utils/logger.ts'`** augments `LogScopes` with `note: true`. This is what makes `logger.debug('note', …)` type-check.

## Relationships
- `src/modules/notes/routes.ts` supplies the `routes` array. The route names it references include `NotesList`, `NoteCreate` and `NoteTarget`.
- `src/modules/notes/tests/record-targets.spec.ts` is a neighbor test. The header says this module anchors the core tests, and the `eventTargets` and `auditTargets` mappings are what a record-target test would exercise. I can't confirm the spec's contents from this file.
- It imports `dictionary` and the `AppModule` type from `@/kernel/registry`.
- It depends on no sibling module, and no module depends on it. The one exception is a docs reference: a `devBlocks` line points at the `WebhookDeliveries` route of `webhooks` through `routeOf`.

## Notes
- The module is `tier:core` (set in its module manifest metadata), so every tier carries it.
- Its shape should not change lightly, because it is the copy-me template and the anchor of the core tests.
- Deleting the folder removes the `note` log scope with it.
- The `LogScopes` augmentation uses the logger module's own interface name. Declaration merging only works against the exact interface it declares.
- `devBlocks` is gated on `import.meta.env.DEV`. Vite folds this to false in a build, so no dev text reaches production.
- The routes sit behind `meta.access` and `meta.can`. The navigation entry and screens disappear for users the server's rules don't admit. The one public route needs neither.
- For a barrel and a slot contribution, the header points to the `site` module.
