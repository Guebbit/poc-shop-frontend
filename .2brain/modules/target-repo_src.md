---
tags:
  - 2brain
  - 2brain/module
  - project/target-repo
type: module
module: src/
files: 22
updated: 2026-12-19T12:37:34.951693+00:00
---

# src/

## Purpose

`src/` is the application's source root. It holds the entry point and composition root (`main.ts`, `App.vue`), the list of enabled domain modules (`modules.ts`), and two small cross-cutting layers. The first is `kernel/`, the module-system plumbing that lets modules and the shell cooperate without importing each other. The second is `i18n/`, a self-contained localization runtime. The domain features themselves live in subfolders such as `src/modules/`, and `src/` is where they are wired into a running app.

## Key parts

- **Composition root**
  - `main.ts` wires infrastructure (pinia, router, i18n, vuetify, vue-query) to the data that enabled modules contribute. That data covers locale dictionaries, response schemas, the session credential, audit flags and targets, and slots. It boots as a single promise chain so no step races the next.
  - `App.vue` is a deliberately minimal root. It renders the active route and a screen-reader live region that announces page changes. It also keeps the browser's address-bar colour in step with the theme.
- **Module list**
  - `modules.ts` is the generated registry of enabled domain modules and names none of them. Adding or removing a folder under `src/modules/` and running `npm run regenerate` is how a domain is enabled or disabled.
- **`kernel/`**
  - `registry.ts` defines the `AppModule` manifest and the shapes a module can contribute: nav, tours, audit links, event links and dev-panel content.
  - `slots.ts` provides extension points. A slot owner calls `useSlot(name)` and contributors supply components through their manifest, so the dependency runs contributor → owner.
  - `route-access.ts` holds the single rule for whether a visitor may enter a route. The router guard, the nav, the History link and the audit link all use it.
  - `route-link.ts`, `order-link.ts` and `history-link.ts` build links to routes that may be absent from the current build. They check with `router.hasRoute`, and a missing route produces no link.
  - `audit-flags.ts` and `record-routes.ts` are boot-time registries. They let the audit log and the webhook delivery log name records they don't own.
  - `work-counts.ts`, `use-badge-refresh.ts` and `inbox-notices.ts` support the staff nav badges. They give a shared count store, a refresh policy with no timer, and a read-only view of the inbox.
- **`i18n/`**
  - `index.ts` is the runtime. It tracks which languages exist and are loaded, and it runs the load/activate/merge pipeline. Dictionaries are code-split per locale.
  - `language-label.ts` and `country-label.ts` produce localized display names for pickers. `country-label.ts` also feeds printed addresses.
  - `router-link.ts` rewrites vue-router locations so they carry the current locale.
  - `pseudo.ts` defines the `en-XA` pseudo-locale, a QA aid that exposes truncation and hardcoded strings.
- **Types and ambient declarations**
  - `types/index.ts` is a barrel that exposes the generated Orval REST types and AsyncAPI feed types as `@/types`.
  - `globals.d.ts` declares identifiers that Vite's `define` replaces at build time.
  - `vite-env.d.ts` types every `import.meta.env.VITE_*` variable.

## How it connects

- **`src/infrastructure/`**: This is the bottom tier and may not import `@/modules`. `main.ts` therefore hands it the module-contributed data, such as locale dictionaries, response schemas and the session credential. API-stored locale overrides are layered on in `src/infrastructure/locale-overrides.ts`, which `main.ts` and the router guard call.
- **`src/modules/`**: Each module declares an `AppModule` manifest against the types in `kernel/registry.ts`. Modules may import the kernel but not `src/app`. The kernel may not import `@/modules`, so the data flows through registries installed at boot.
- **`src/modules/observability/` and `src/modules/locales/`**: The audit flags and targets that observability reads are installed from the enabled modules' manifests. Locale data for i18n is contributed the same way, with `src/modules/locales/` being the related module.
- **`src/app/`**: This is a separate tier. Modules may not import it, which is why module-generic helpers such as `route-link.ts` live in the kernel.
- **`scripts/audit/`, `docs/understand/` and the repository root**: These connect through the build and generation tooling. `npm run regenerate` produces `modules.ts`, and the root config enforces the module-boundary rules in `eslint.config.ts`.

## Where to start

- `src/main.ts`: it shows how the whole app is assembled and which module-contributed data reaches which infrastructure piece.
- `src/kernel/registry.ts`: it defines the `AppModule` manifest, so it explains what a module can declare and how the shell consumes it.

## Connected modules
```mermaid
flowchart LR
    m_src["src/"]
    m_docs_understand["docs/understand/<br/>31 files"]
    m_scripts_audit["scripts/audit/<br/>40 files"]
    m_src_app["src/app/<br/>31 files"]
    m_src_infrastructure["src/infrastructure/<br/>54 files"]
    m_src_modules["src/modules/<br/>125 files"]
    m_src_modules_locales["src/modules/locales/<br/>44 files"]
    m_src_modules_observability["src/modules/observability/<br/>36 files"]
    m_src --- m_docs_understand
    m_src --- m_scripts_audit
    m_src --- m_src_app
    m_src --- m_src_infrastructure
    m_src --- m_src_modules
    m_src --- m_src_modules_locales
    m_src --- m_src_modules_observability
    style m_src stroke-width:3px
```

[[target-repo_ROOT|/ (repository root)]] · [[target-repo_docs_understand|docs/understand/]] · [[target-repo_scripts_audit|scripts/audit/]] · [[target-repo_src_app|src/app/]] · [[target-repo_src_infrastructure|src/infrastructure/]] · [[target-repo_src_modules|src/modules/]] · [[target-repo_src_modules_locales|src/modules/locales/]] · [[target-repo_src_modules_observability|src/modules/observability/]]

## Files
- `src/App.vue` — The root Vue component and deliberately minimal composition root. It renders the active route and a screen-reader live region that announces page changes, and it keeps the browser's address-bar colour in step with the theme. Domain-specific state does not belong here.
- `src/globals.d.ts` — Ambient type declarations for globals that Vite's `define` option replaces with literal values at build time. These identifiers don't exist at runtime, so they are declared here instead of imported.
- `src/i18n/country-label.ts` — Provides a single helper that returns a country's display name localized in the current viewing language. It is the country counterpart of `languageLabel`, and it labels the country pickers' options and, through `formatCountry`, printed addresses.
- `src/i18n/index.ts` — Core i18n runtime for the app: it tracks which languages exist, which are loaded, and provides the load/activate/merge pipeline that every locale switch goes through. Bundled dictionaries are code-split per locale. It is intentionally self-contained (no knowledge of modules, Pinia, or the generated API client) so `src/i18n/` can be lifted out into its own package. API-stored overrides are layered on top elsewhere (`src/infrastructure/locale-overrides.ts`, called from `main.ts` and the router guard).
- `src/i18n/language-label.ts` — Provides a plain function that produces the display name for a language in a picker option. It was factored out of `AppLanguageSwitcher.vue` so the logic is a function rather than a component that has to be mounted.
- `src/i18n/pseudo.ts` — Defines the pseudo-locale `en-XA`, a development and QA aid that makes English output visibly non-English. Text gets accented, lengthened characters (the `accented` strategy of `pseudo-localization`) and each message is wrapped in `⟦ ⟧`. A clipped message loses its closing bracket, which exposes truncation. A string with no opening bracket was never translated, which exposes a hardcoded string. It works on the output side through vue-i18n's post-translation hook, so no message syntax is parsed.
- `src/i18n/router-link.ts` — Rewrites any vue-router location so it carries the current locale. String and `path`-based locations get a locale path prefix, while named locations get `params.locale` injected. The two forms need different handling because vue-router ignores `params` whenever `path` is present.
- `src/kernel/audit-flags.ts` — Holds the set of audit flags that the audit log can filter and badge by. The enabled modules' flags are installed once at boot, so the audit log never has to import the modules that raise them. A build without those modules simply has no flag filter, and observability code names no flags.
- `src/kernel/history-link.ts` — Provides the link for the "History" button on a staff record page. It points at the audit log filtered to that record (`GET /audit?target=<id>`). The link is only produced when the audit route exists in the build and the current visitor is allowed to access it.
- `src/kernel/inbox-notices.ts` — Exposes a small, read-only view of the notification inbox for code that must not import the module that fills it. The inbox module stores each server row in a persistent toolkit message's `meta`, stamped `source: 'inbox'`. This file reads that stamp, plus the row's `code` and `readAt`, so a counter (e.g. the bell) can follow the inbox without depending on the module that populates it.
- `src/kernel/order-link.ts` — Provides Vue composables that build links to order pages for modules other than `orders`. Because `orders` is a sibling module, the route is looked up by name and only if the current build includes it. When it doesn't, no link is produced and the caller renders plain text.
- `src/kernel/record-routes.ts` — Holds the boot-time registry that maps records to the staff page that displays them, for two readers that name records they don't own: the audit log (by target type) and the webhook delivery log (by event family or event name). The enabled modules' `auditTargets` and `eventTargets` are installed once at boot. This is needed because the kernel may not import `@/modules`, and those readers may not import the modules that own the records.
- `src/kernel/registry.ts` — Defines the module registry's types: the `AppModule` manifest and the shapes a module can contribute to the shell (navigation, tours, audit links, event links, development-panel content). A module declares everything the application must do for it in one typed object, so "what does this domain touch" is answerable from one file. `src/modules.ts` lists the enabled modules (generated from the folders), and this file turns that list into a running application. Modules are deliberately not discovered from the filesystem. An explicit list keeps the build statically typed and tree-shakeable, and enabling or disabling a domain is a one-line edit.
- `src/kernel/route-access.ts` — Holds the single access rule that decides whether a visitor may enter a route. It lives in the kernel because four callers ask the same question: the router guard, the nav, the History link, and the audit link for the api-keys revoke question. Using one expression means they cannot disagree.
- `src/kernel/route-link.ts` — Provides module-system-generic helpers for building a route location to a sibling module's route by name, but only when that route actually exists in the current build. A module reaching a sibling's route is a dependency that `dependsOn` cannot see, so these helpers use `router.hasRoute` to avoid `vue-router`'s throw on an unresolved name. The file lives in `kernel` because it knows nothing about this app's routes, only the `hasRoute` contract. Modules may import kernel but not `src/app` (per the module-boundary rules in `eslint.config.ts`).
- `src/kernel/slots.ts` — Defines the extension-point mechanism. A module *owns* a slot (a place in one of its views), and other modules *contribute* components to it through their manifest's `slots` field. The owner calls `useSlot(name)` and renders whatever arrives, so the dependency runs contributor → owner and the owner never imports its contributors. For example, the product page can offer "add to cart" without `products` knowing the cart exists.
- `src/kernel/use-badge-refresh.ts` — A Vue composable that decides when a staff nav badge should re-read its count. It is written once and shared by every badge that has its own read. It re-reads on route changes, tab visibility, viewer changes and staff notices, and it clears the count when the reader is gone. There is no timer. The triggers are all the person moving around the app.
- `src/kernel/work-counts.ts` — Holds the open-work counts shown on the staff nav badges in a module-level reactive store. Screens that wear a badge can read their count without importing the module that fills it. There is one writer (`shop-tasks`, from `GET /shop-tasks/summary`) and many readers (the manifests of the modules that own the screens).
- `src/main.ts` — Entry point and composition root of the app. It wires infrastructure (pinia, router, i18n, vuetify, vue-query) to the data contributed by enabled modules (locale dictionaries, response schemas, session credential, audit flags/targets, slots). It then boots the app as a single promise chain so no step races the next. The wiring exists here because `infrastructure` is the bottom tier and may not import `@/modules`, so the composition root hands the data down.
- `src/modules.ts` — This file is the registry of which domain modules this build serves. It deliberately names no module. The list is generated, so adding or removing a domain means adding or deleting a folder under `src/modules/` and running `npm run regenerate`. Any other breakage after that is real coupling that should stay visible.
- `src/types/index.ts` — A barrel file that exposes the app's generated types (the Orval REST client types and the AsyncAPI feed types) through one import path, `@/types`. It holds no types of its own. View-only types that a single module owns (`realtime`, `webhooks`) live in that module's own `types.ts`.
- `src/vite-env.d.ts` — Ambient TypeScript declarations that type every `import.meta.env.VITE_*` variable the app reads. It makes reading an undeclared `VITE_*` key a compile error instead of an implicit `any`.

---
[[target-repo_INDEX|← target-repo index]]
