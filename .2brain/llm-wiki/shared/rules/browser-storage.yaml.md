---
source: shared/rules/browser-storage.yaml
source_sha256: 8905d413c0a90c71313b696cf6cb052e7294e6d646c90e3a411b6253b98f5e29
context_sha256: 55bea2039eb03b5b09d6c61356187921cdafb08974b774f50ef35163cdf4b053
generated_at: 2026-12-19T10:57:33.839059+00:00
model: claude-code:claude-sonnet-5-5
---

# shared/rules/browser-storage.yaml

## Purpose
Declares what the frontend shell itself stores in a visitor's browser (cookies, localStorage, sessionStorage). It feeds the privacy page's table of browser-storage rows. The backend's cookies are not listed here. They come from `contracts/cookies.yaml`, which `sync:frontend` copies from the backend.

## Key elements
All entries sit under a top-level `items:` map, keyed by row id. Each row has `name`, `setter`, `kind`, `necessity` and `group`, and some also have `when`.

- `themePreference` – cookie, necessary, group `choices`.
- `analyticsConsent` – cookie, necessary, group `choices`, only when `analytics` is configured.
- `toursSeen` – localStorage, necessary, group `choices`.
- `staleDeployReloaded` – sessionStorage, stored name `app:stale-deploy-reloaded`, necessary, group `choices`.
- `umamiDisabled` – localStorage `umami.disabled`, set by a `library`, necessary, group `consent`, only when `analytics` is configured.
- `faroNavigation` – sessionStorage `com.grafana.faro.lastNavigationId`, set by a `library`, necessity `consent`, group `consent`, only when `faro` is configured.

Field semantics, as described in the file's header comment:
- `group`: the privacy-table section. It is one of `sign-in`, `choices`, `cart`, `consent`, in that order.
- `when`: the row exists only where the feature is configured. `analytics` means a consent banner exists. `faro` means a Faro receiver is configured. If `when` is absent, the row always exists.
- `setter`: `frontend` or `library` in this file.
- `kind`: `cookie`, `localStorage` or `sessionStorage` in this file.

## Relationships
- `src/modules/account/browser-storage.yaml` and `src/modules/cart/browser-storage.yaml` use the same format. Each module declares what it sets, and the build joins the backend cookies, this file and the module files into one set of rows.
- Within a group, the order is backend cookies first, then this file, then each module by name.
- `scripts/audit/spec-drift/SKILL.md` and `scripts/audit/spec-gaps/SKILL.md` are audit skills linked to this file in the dependency graph. The file content does not show how they interact with it.

## Notes
- The build fails if an id is declared twice, or if two rows share a stored name.
- Purpose and lifetime texts are not in this file. They are translation keys under `browser-storage.rows.<id>`, so each new row needs matching translations.
- A row's `name` can differ from its id, for example `staleDeployReloaded` is stored as `app:stale-deploy-reloaded`.
