---
source: contracts/frontend-links.yaml
source_sha256: df4b68bc76f48fbf0e1a021b1c4ef8545152d399f9ab035392cc84987d847b64
context_sha256: bc0eda2375dfd6a10b9fc15d2a1db01b6f52a9e69156739a4a4808813f713840
generated_at: 2026-12-19T10:42:33.359968+00:00
model: claude-code:claude-sonnet-5-5
---

# contracts/frontend-links.yaml

## Purpose
A generated contract listing the frontend routes that the backend puts in mail and sitemap links, plus the staff screens that work-notice mails point at. It is built by `npm run regenerate` from a shared root rules file and each module's `frontend-links.yaml`, so it must not be edited by hand. The frontend gets a copy too (`sync:frontend`). Its tests walk the router against the file, so a path the router lacks is caught before it becomes a 404 in a reader's inbox.

## Key elements
- `links`: paths under `/<locale>/` for mail and sitemap links. `{token}` and `{id}` are filled in by the backend. Entries:
  - Token links: `verify`, `reset`, `setup`, `restore`, `emailChange` and `emailUndo`. Each carries the token in the URL fragment (`#token=`).
  - Id links: `notePublished` (`notes/published/{id}`), `order` and `product`.
  - Fixed paths: `export`, `terms`, `privacy`, and `contact` (pre-filled with `?category=account`).
- `staticPages`: public pages that take no id. `''` is the home page. The others are `terms`, `products`, `about`, `faq`, `privacy`, `legal` and `contact`.
- `staffPages`: staff screens for work-notice mails.
  - Id routes: `webhookSubscription`, `return`, `order`, `task` and `user`.
  - Plain routes: `inventory`, `salesPayments`, `heldAccounts` and `taxRules`.
  - Summary rows: eleven filtered-list rows for the "{n} things need you" summary, from `transfersDue` through `staleRefunds`. Each opens a list filtered by query keys.

## Relationships
- `docs/modules/account.md` and `docs/modules/notes.md` document modules that can contribute rows through their own `frontend-links.yaml`. Rows such as `notePublished` (notes), and the account token links `setup`, `restore`, `emailChange` and `emailUndo`, are the kind of row a module owns for its own pages.
- A row is declared by the module that owns its page, or else by the module that reads it. Rows no single module owns come from the shared root rules file.

## Notes
- The token is in the URL fragment because a browser never sends the fragment to a server (RFC 3986 §3.5).
- Each `links` entry can be overridden by an env var under `links:`, and the env var names differ per backend. `staffPages` cannot be overridden, because a staff screen is not a deployment's choice.
- `unshipped` and `awaitingTracking` or `undelivered` open lists that may be wider than the count they represent. For example, `unshipped` shows every age. `awaitingTracking` and `undelivered` use the same `status=shipped` query.
- The bell and the digest mail share the summary rows, so the two cannot drift.
- `links.order` and `staffPages.order` are different routes: `orders/{id}` appears in both.
