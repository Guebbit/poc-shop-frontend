---
tags:
  - 2brain
  - 2brain/module
  - project/target-repo
type: module
module: src/modules/notes/
files: 40
updated: 2026-12-19T12:39:38.834670+00:00
---

# src/modules/notes/

## Purpose

The `notes` module is a self-contained domain for authoring and publishing notes. It covers a staff-only create/edit/list/detail flow, a note lifecycle (publish, archive, unarchive) driven by what the server says is allowed, and a public page for published notes. It is small and standalone, and it is meant to be copied as a template for new domains. Deleting the folder removes the module, along with its response-schema validation and its tests.

## Key parts

- **Manifest and wiring**
  - `module.ts` is the one file the app loads. It registers the routes, navigation entry, response schemas, locale loaders and loading keys.
  - `routes.ts` pairs each path with a lazy-loaded view and its `meta` access rules.
  - `response-schemas.ts` builds the response-envelope schemas for every `note` operation from the generated API.
  - `index.ts` is the public barrel for sibling modules.
- **Views (`views/`)**
  - `NotesList.vue` has server-side sorting and filters, with filters, page and sort mirrored into the URL.
  - `NoteTarget.vue` is the detail screen. It hosts the status controls, the delete flow and links to related screens.
  - `NoteCreate.vue` and `NoteEdit.vue` are the forms. Edit sends only the changed fields, handles the 412 "changed since loaded" conflict, and goes read-only when `actions.update` is false.
  - `NotePublished.vue` is the public, no-session page. It reads through `fetchPublished` and keeps the result in local state.
- **State and API (`store.ts`)**
  - The Pinia store `useNoteStore` holds the module's state and every call to the generated API client.
  - It declares the resource through the toolkit's `useStructureCrudApi`. Hand-written actions cover lifecycle transitions, cover upload, the public read and an idempotent create.
- **Lifecycle UI**
  - `composables/use-note-transition.ts` applies a status event to the routed note, reports errors, and re-reads the note on a 409.
  - `components/NoteStatusActions.vue` renders one button per event the server flagged open in `note.actions`. It decides nothing itself.
  - `provided.ts` is a typed provide/inject pair. A screen uses it to hand its note and the status-change mutation down to `NoteStatusActions`.
- **Domain rules and forms**
  - `domain/publication.ts` (re-exported from `domain/index.ts`) provides `publicationOf`. It ranks `status` over `publishedAt`, because `publishedAt` is never cleared.
  - `schemas.ts` holds the Zod form schema for create and edit. Its length bounds come from the generated API contract, and its messages are i18n thunks.
  - `enums.ts` re-exports `@api` runtime enums for templates, since `.vue` files can't import `@api` themselves.
- **Tests (`tests/`)**
  - Vitest specs cover the views, the store, the composable, the provide/inject pair, the schemas and their i18n, `publicationOf`, route access rules, and the record targets used by the audit log and notification bell.
  - Cypress specs in `tests/e2e/` cover the full loop, role access, failure-path action rows, accessibility, visual regression and resilience. `tests/lighthouse.ts` declares the Lighthouse case for the public page.

## How it connects

- **Repository root and `src/infrastructure/`:** the module relies on shared tooling such as the toolkit's CRUD helper, the generated API client (`@api`, `orvalMutator`), the kernel registry, and the shared e2e helpers (`sweepA11y`, `sweepVisual`, `actionTable`). The evidence given doesn't say which of these live in the root and which in `src/infrastructure/`.
- **`src/modules/account/`:** the evidence doesn't describe a direct relationship. The module's access rules are tied to personas such as the demo editor, admin and customer, which suggests a link to account-based permissions.
- **Outbound:** other modules see only what `index.ts` exports. The `note` module declares staff-page record targets that the audit log and notification bell consume through the kernel registry. The History button on `NoteTarget` appears only on builds that include the `observability` module, and only when the viewer can `read:AuditLog`.

## Where to start

- `module.ts`: shows how the module plugs into the app (routes, nav, schemas, locales).
- `store.ts`: holds all the API traffic and state, which makes it the key to the views.
- Then `views/NoteTarget.vue`, to see the lifecycle flow end to end with `use-note-transition.ts`, `provided.ts` and `NoteStatusActions.vue`.

## Connected modules
```mermaid
flowchart LR
    m_src_modules_notes["src/modules/notes/"]
    m_src_infrastructure["src/infrastructure/<br/>54 files"]
    m_src_modules_account["src/modules/account/<br/>113 files"]
    m_src_modules_notes --- m_src_infrastructure
    m_src_modules_notes --- m_src_modules_account
    style m_src_modules_notes stroke-width:3px
```

[[target-repo_ROOT|/ (repository root)]] · [[target-repo_src_infrastructure|src/infrastructure/]] · [[target-repo_src_modules_account|src/modules/account/]]

## Files
- `src/modules/notes/components/NoteStatusActions.vue` — A small presentational component that renders one button per lifecycle event (`publish`, `archive`, `unarchive`) that the server has flagged as open in `note.actions`. It makes no decisions about which transitions are allowed. It is also the "injecting half" of a provide/inject pair: it is a separate component so the provided value crosses a component boundary.
- `src/modules/notes/composables/use-note-transition.ts` — Composable that drives a note's lifecycle "status door" for the detail and edit screens. It asks the server to apply an event to the routed note, reports success or failure, and re-reads the note when the server answers 409 (a peer moved it first). It exists because two callers share this behavior.
- `src/modules/notes/domain/index.ts` — The domain barrel for the notes module. It re-exports the module's pure rules so screens import from one place (`domain/`). Per its doc comment, a module gets a `domain/` folder once a rule has 2+ callers or a trap. Here, the only rule is the reading rule `publicationOf`. The comment points to `docs/understand/domain-layer.md` for background.
- `src/modules/notes/domain/publication.ts` — Domain rule that reduces a note's `status` and `publishedAt` fields to a single publication reading for screens to display. It only ranks fields the server already sent. It decides nothing itself and returns a verdict, not copy. It exists because `publishedAt` is stamped on the first publish and never moved or cleared, so the date alone never means "live". The status has to decide that.
- `src/modules/notes/enums.ts` — Re-exports the runtime enum constants that the notes module's templates branch on, taken from the generated API (`@api`). A `.vue` file may not import `@api` itself, so the enums are re-exported from this plain TypeScript file. They cover the note lifecycle: the list's status filter, its sort, and its URL state.
- `src/modules/notes/index.ts` — Public barrel for the Notes module. It lists everything a sibling module may import from Notes, so consumers use this one entry point and don't copy Notes logic.
- `src/modules/notes/module.ts` — The manifest for the `notes` module, which is the one file the application loads directly. It wires the domain's routes, navigation entry, response schemas, locale loaders and loading keys into the registry. It is a small, standalone domain meant to be copied as a template for new domains, and it anchors the core tests.
- `src/modules/notes/provided.ts` — Defines a typed provide/inject pair that lets a notes screen hand its current note, and one allowed mutation, down to descendant components. A `Symbol`-based `InjectionKey` carries the value's type, so `inject` needs no annotation. A rename is a compile error on both the providing and consuming side. The file can be deleted if no descendant needs what its screen holds.
- `src/modules/notes/response-schemas.ts` — Declares the response-envelope schemas for the `notes` backend module. It builds the list of response-schema rows for every `note` operation from the generated API schemas, so the module doesn't need a line per route. Registering it through the module manifest means enabling the domain turns its contract validation on, and deleting the module folder turns it off.
- `src/modules/notes/routes.ts` — Defines the route table for the notes module: each path is paired with a lazy-loaded view and the `meta` rules the router checks. It exists so the module can be mounted under the app's module registry. Views load their own records, so no route guard fetches data.
- `src/modules/notes/schemas.ts` — Defines the Zod validation schema for the note form, shared by create and edit. Error messages are i18n thunks, so they resolve at parse time. Length bounds come from the generated API contract rather than being restated here.
- `src/modules/notes/store.ts` — Pinia store (`useNoteStore`, id `'note'`) that holds the notes domain's state and every call the domain makes to the generated API client. It declares the resource through the toolkit's `useStructureCrudApi` and adds hand-written actions for what the generic CRUD doesn't cover: lifecycle transitions, cover upload, a public read, and an idempotent create.
- `src/modules/notes/tests/e2e/a11y.cy.ts` — Cypress accessibility sweep for the `note` module. It lists the module's routes and passes them to the shared `sweepA11y` helper. Signed-in screens run as the demo editor, because authoring is staff-only. The one public screen runs as an anonymous visitor. The file sits inside the module so that deleting the module also deletes its a11y coverage.
- `src/modules/notes/tests/e2e/actions.cy.ts` — Cypress e2e spec declaring the note module's failure-path rows for the shared `actionTable` runner. Each row presses a control while its request is answered with a server fault. The page must then show the alert, keep what was typed, and work again once the stub is removed. The file's own docs call it the table a new module copies.
- `src/modules/notes/tests/e2e/note.cy.ts` — Cypress end-to-end spec that drives the real app through the notes module's full loop: an editor writes a note, publishes it, and a stranger reads it, while the lists narrow to whoever is asking. It relies on the backend's demo scenario, which seeds the editor with three notes (one per status) and the admin with one published note. Authoring is staff-only. `roles.cy.ts` covers a customer being turned away, so this file does not.
- `src/modules/notes/tests/e2e/note.visual.cy.ts` — Cypress visual-regression route list for the note module. It declares which pages to screenshot and hands them to the shared `sweepVisual` helper. It covers the notes list and detail pages as the demo editor, and the public published-note page as a guest. It relies on the backend's demo scenario to seed the pinned note ids.
- `src/modules/notes/tests/e2e/resilience.cy.ts` — Cypress e2e spec holding the notes module's share of the shell's resilience sweep (`tests/e2e/specs/resilience.cy.ts`). It checks that the notes list, detail, edit and public pages render, log nothing unexpected, and fit the viewport. Per its header comment, it names no value, for the reason the central file gives.
- `src/modules/notes/tests/e2e/roles.cy.ts` — Cypress e2e spec that checks who may open the note pages. Each persona walks the listed pages and buttons, and the browser must match what that persona's own permission rules say. It sits inside the notes module so that deleting the module also deletes its role sweep. It also includes one hand-written test for a record owned by another author.
- `src/modules/notes/tests/lighthouse.ts` — Declares the Lighthouse case contributed by the notes module: the single public page, a published note viewed by a guest. Each module keeps its own cases alongside its tests (see `docs/understand/tours.md`).
- `src/modules/notes/tests/note-create-view.spec.ts` — A Vitest component spec that mounts the real `NoteCreate` page against a real memory-history router. It covers client-side validation, the exact payload sent, where a successful create navigates, and how server refusals are shown. The store's `createNote` is spied at the store level. The HTTP layer below it has its own suite.
- `src/modules/notes/tests/note-edit-view.spec.ts` — Vitest spec for the notes edit page (`NoteEdit.vue`). It mounts the real view against a real memory-history router and the real module routes. The store's network-facing actions are spied on. The suite checks that the form opens filled from the cached record, that a save sends only the changed fields, that a failed save blocks the form in place, and how the page shows the server-listed moves and permissions.
- `src/modules/notes/tests/note-published-view.spec.ts` — Vitest spec for the `NotePublished` view, the public page for a published note. The page reads through the store's public call (`fetchPublished`) and holds the result locally. A 404 sends the visitor to the shell's Error page. The same 404 is returned for drafts and archived notes. The spec covers the happy path, the loading state, the 404 redirect, and stale or late responses.
- `src/modules/notes/tests/note-status-actions.spec.ts` — Vitest spec for the `NoteStatusActions` component, the injecting half of the provide/inject pair for notes. It checks that the component renders only the status-change buttons the server flagged open in the note's `actions`, and that clicking one calls the provider's `changeStatus`, not the store.
- `src/modules/notes/tests/note-target-confirm-once.spec.ts` — A Vitest regression test for `NoteTarget`'s delete button. It checks that pressing delete twice before the first confirmation resolves asks for confirmation only once and deletes the note only once.
- `src/modules/notes/tests/note-target-history.spec.ts` — Vitest spec for the History button on `NoteTarget`, run on builds that include the `observability` module (`// requires-module: observability`). It mounts the page against the real `AuditLog` route, so whether the button appears depends on the viewer's `read:AuditLog` ability. The sibling `note-target-links.spec.ts` covers the same button with a stub route, which holds on every tier.
- `src/modules/notes/tests/note-target-links.spec.ts` — Vitest spec for the link buttons on the `NoteTarget` page: translations, public page and history. It checks that each button follows the viewer's ability or access rule, the note's status, and whether the current build has the target screen's route. It stubs the target screens so the tests pass on any tier.
- `src/modules/notes/tests/notes-list-view.spec.ts` — Vitest spec for the `NotesList` page, checking that sorting is done on the server. It also checks how a failed load is shown. Only the `listNotes` API call is mocked. The real Pinia store, search logic, router and page run together, and the tests assert on the request that goes out.
- `src/modules/notes/tests/provided.spec.ts` — Unit tests for `src/modules/notes/provided.ts`, the typed provide/inject pair for sharing a note. The tests mount a real parent/child component tree, since `provide`/`inject` only work inside a component instance. They check that a descendant receives the same ref and the same mutation the provider holds.
- `src/modules/notes/tests/publication.spec.ts` — Vitest spec for `publicationOf`, the notes module's single rule for deciding a note's publication state from its `status` and `publishedAt`. The input space is three statuses times a date present or absent, so the spec enumerates every case instead of using property-based testing. It pins one trap: `publishedAt` is stamped on first publish and never cleared, so the date alone must never read as "live".
- `src/modules/notes/tests/record-targets.spec.ts` — A Vitest spec checking that the `note` module declares the staff pages that the audit log and notification bell rely on. It reads those declarations through the kernel registry with only this module installed, the same way the consuming features do.
- `src/modules/notes/tests/routes.spec.ts` — A Vitest spec that pins the access rules of every route declared by the notes module. It checks the module's raw route records by name instead of a resolved router. Each expected value is written out, not derived, so a route that quietly loses `meta.access` can't pass as a public one.
- `src/modules/notes/tests/schemas-i18n.spec.ts` — Vitest spec proving that the notes module's `noteFormSchema` and its English and Italian locale dictionaries agree: validation messages follow the active locale. The general mechanism (thunked Zod messages re-resolving at parse time) is tested elsewhere, in `tests/cross-cutting/schemas-i18n.spec.ts`. This file covers only the notes-specific schema and dictionaries, so it lives with the domain.
- `src/modules/notes/tests/schemas.spec.ts` — Vitest spec for `noteFormSchema`, the validation schema used by the note create and edit forms. It checks what the form accepts and refuses. Length bounds come from the generated API contract instead of being hard-coded in the tests.
- `src/modules/notes/tests/store.spec.ts` — Unit tests for the Pinia note store (`useNoteStore`). They mock the HTTP transport (`orvalMutator`) and assert on the raw requests the store's actions send. Every canned response is first parsed through the real contract schema via `parseOrvalFixture`, so a fixture that drifts from `openapi.yaml` fails here.
- `src/modules/notes/tests/use-note-transition.spec.ts` — Vitest spec for the `useNoteTransition` composable, the status-change entry point used by the note detail and edit screens. It checks three behaviours: a success clears the error, a refusal is shown in place, and a 409 also re-reads the record past the cache. It also checks that only one move can run at a time.
- `src/modules/notes/views/NoteCreate.vue` — The "create note" page of the notes module. It renders a title and body form inside the shared `FormCard`, validates it, creates the note through the notes store, and then navigates to the new note. A failed create blocks the form in place instead of showing a toast.
- `src/modules/notes/views/NoteEdit.vue` — Edit screen for a single note (component name `NoteEditPage`). It hydrates a form from the cached note matching the route `id`, sends only the changed fields as a PATCH, and optionally uploads a cover image. It surfaces a "note changed since loaded" (412) conflict with a "reload latest" path. Status is not an editable field. It is handled by server-listed transitions, and the form becomes read-only when the note's `actions.update` is `false`.
- `src/modules/notes/views/NotePublished.vue` — Public page that shows a single published note. It reads the note through the store's `fetchPublished` call, which needs no session. The result is held in local component state, not the signed-in cache. According to the file's module doc, a draft, an archived note and a missing id all answer 404.
- `src/modules/notes/views/NoteTarget.vue` — Detail screen for a single note (`NoteTargetPage`). It reads the note selected by the route `id` from the store cache and lays it out with the shared detail skeleton. It also hosts the status transition controls, the delete flow, and links to related screens (edit, translations, public view, history, list).
- `src/modules/notes/views/NotesList.vue` — The notes module's list screen (component name `NotesListPage`). It connects the note store's paginated search to a filter form (text, status, page size) and a server-sorted `DataTable`. Filters, page and sort are mirrored into the URL so a view can be linked. Row actions follow each row's `actions` flags.

---
[[target-repo_INDEX|← target-repo index]]
