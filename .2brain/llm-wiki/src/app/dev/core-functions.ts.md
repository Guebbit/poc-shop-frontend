---
source: src/app/dev/core-functions.ts
source_sha256: 27b901183023765af5a81021a6a7c5106d399da75bcb376869b9289dc45661e7
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T09:51:44.473164+00:00
model: claude-code:claude-sonnet-5-5
---

# src/app/dev/core-functions.ts

## Purpose
Supplies the "kernel and infrastructure" block of data for the development panel. The panel draws one block per enabled module, each declared in that module's `devBlocks`, plus this block last. It covers functionality that belongs to no module and is identical on every tier. The text is English on purpose, since the panel carries no locale key.

## Key elements
- `CORE_BLOCK` (exported, typed `AppDevelopmentBlock`): always shown, under the heading `core`, with the title "Kernel and infrastructure". Its `lines` list what the kernel provides:
  - Images (stored, stripped, thumbnails), linked to the `NotesList` route (`routeOf: 'notes'`).
  - Mails ("the sink below"), with no route.
  - Outbox (events written with the data and delivered later), marked `serverOnly`.
  - Config, liveness and readiness ("the links below"), with no route.
  - Usage statistics and crash reports, only after consent. Linked to the privacy static page via `staticPageRouteName('privacy')` (`routeOf: 'site'`).
  - Upload limits, request budgets, idempotent retries, cache and security headers, marked `serverOnly`.

## Relationships
None. The file has no graph neighbors.

## Notes
- Each line has `text` and may have `route`, `routeOf` and `serverOnly`. A route is given only when a screen shows the feature.
- Module-specific blocks come from each module's `devBlocks`. Only kernel and infrastructure features belong here.
